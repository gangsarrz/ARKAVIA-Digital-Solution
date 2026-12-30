import 'server-only';

import crypto from 'node:crypto';
import { getServerEnv } from '@/lib/env';

function getSnapBaseUrl(isProduction: boolean) {
  return isProduction
    ? 'https://app.midtrans.com/snap/v1/transactions'
    : 'https://app.sandbox.midtrans.com/snap/v1/transactions';
}

function getCoreApiBaseUrl(isProduction: boolean) {
  return isProduction
    ? 'https://api.midtrans.com/v2'
    : 'https://api.sandbox.midtrans.com/v2';
}

export async function fetchMidtransTransactionStatus(orderId: string) {
  const { MIDTRANS_SERVER_KEY, MIDTRANS_IS_PRODUCTION } = getServerEnv();
  if (!MIDTRANS_SERVER_KEY) {
    throw new Error('MIDTRANS_SERVER_KEY belum dikonfigurasi di .env.local');
  }

  const authHeader = Buffer.from(`${MIDTRANS_SERVER_KEY}:`).toString('base64');
  const response = await fetch(
    `${getCoreApiBaseUrl(MIDTRANS_IS_PRODUCTION === 'true')}/${encodeURIComponent(orderId)}/status`,
    {
      method: 'GET',
      headers: {
        Accept: 'application/json',
        Authorization: `Basic ${authHeader}`,
      },
      cache: 'no-store',
    }
  );

  if (!response.ok) {
    return null;
  }

  return (await response.json()) as {
    order_id?: string;
    status_code?: string;
    gross_amount?: string;
    transaction_status?: string;
    fraud_status?: string;
  };
}

export function verifyMidtransSignature(params: {
  orderId: string;
  statusCode: string;
  grossAmount: string;
  signatureKey: string;
}): boolean {
  const { MIDTRANS_SERVER_KEY } = getServerEnv();
  if (!MIDTRANS_SERVER_KEY) {
    throw new Error('MIDTRANS_SERVER_KEY belum dikonfigurasi di .env.local');
  }

  const raw = `${params.orderId}${params.statusCode}${params.grossAmount}${MIDTRANS_SERVER_KEY}`;
  const expected = crypto.createHash('sha512').update(raw).digest('hex');

  const expectedBuf = Buffer.from(expected, 'utf8');
  const receivedBuf = Buffer.from(params.signatureKey, 'utf8');
  if (expectedBuf.length !== receivedBuf.length) {
    return false;
  }

  return crypto.timingSafeEqual(expectedBuf, receivedBuf);
}

export async function createMidtransSnapTransaction(payload: {
  orderId: string;
  grossAmount: number;
  customerDetails: {
    firstName: string;
    email: string;
    phone: string;
  };
  itemDetails?: Array<{
    id: string;
    name: string;
    price: number;
    quantity: number;
  }>;
}) {
  const { MIDTRANS_SERVER_KEY, MIDTRANS_IS_PRODUCTION } = getServerEnv();
  if (!MIDTRANS_SERVER_KEY) {
    throw new Error('MIDTRANS_SERVER_KEY belum dikonfigurasi di .env.local');
  }

  const authHeader = Buffer.from(`${MIDTRANS_SERVER_KEY}:`).toString('base64');
  const response = await fetch(getSnapBaseUrl(MIDTRANS_IS_PRODUCTION === 'true'), {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
      Authorization: `Basic ${authHeader}`,
    },
    body: JSON.stringify({
      transaction_details: {
        order_id: payload.orderId,
        gross_amount: payload.grossAmount,
      },
      customer_details: {
        first_name: payload.customerDetails.firstName,
        email: payload.customerDetails.email,
        phone: payload.customerDetails.phone,
      },
      item_details: payload.itemDetails,
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Midtrans Snap error (${response.status}): ${errorText}`);
  }

  return (await response.json()) as { token: string; redirect_url: string };
}
