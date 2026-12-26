/**
 * Opens Paddle's sandbox checkout for a transaction created by the NixTalk backend.
 * Not connected to any screen yet. The token is a public client-side token; the
 * Paddle API key stays on the server.
 */
const PADDLE_JS_URL = 'https://cdn.paddle.com/paddle/v2/paddle.js';

interface PaddleJs {
  Environment: { set(environment: 'sandbox'): void };
  Initialize(options: { token: string }): void;
  Checkout: { open(options: { transactionId: string }): void };
}

let loading: Promise<PaddleJs> | null = null;

function loadPaddle(clientToken: string): Promise<PaddleJs> {
  loading ??= new Promise<PaddleJs>((resolve, reject) => {
    const script = document.createElement('script');
    script.src = PADDLE_JS_URL;
    script.onload = () => {
      const paddle = (window as unknown as { Paddle: PaddleJs }).Paddle;
      paddle.Environment.set('sandbox');
      paddle.Initialize({ token: clientToken });
      resolve(paddle);
    };
    script.onerror = () => {
      loading = null;
      reject(new Error('Checkout could not be loaded. Please try again.'));
    };
    document.head.appendChild(script);
  });
  return loading;
}

export async function openPaddleSandboxCheckout(clientToken: string, transactionId: string): Promise<void> {
  if (!clientToken.startsWith('test_')) throw new Error('Only Paddle sandbox tokens are allowed.');
  const paddle = await loadPaddle(clientToken);
  paddle.Checkout.open({ transactionId });
}
