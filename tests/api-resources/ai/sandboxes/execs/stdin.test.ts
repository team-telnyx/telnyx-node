// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import Telnyx from 'telnyx';

const client = new Telnyx({
  apiKey: 'My API Key',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
});

describe('resource stdin', () => {
  // Mock server tests are disabled
  test.skip('close: only required params', async () => {
    const responsePromise = client.ai.sandboxes.execs.stdin.close(
      'exec-0192f1c9-3e2a-7b1d-8c4f-5a6b7c8d9e0f',
      { sandbox_id: 'sb-0192f1c2-7a4b-7c3e-9d1e-2f3a4b5c6d7e' },
    );
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('close: required and optional params', async () => {
    const response = await client.ai.sandboxes.execs.stdin.close(
      'exec-0192f1c9-3e2a-7b1d-8c4f-5a6b7c8d9e0f',
      { sandbox_id: 'sb-0192f1c2-7a4b-7c3e-9d1e-2f3a4b5c6d7e', 'Idempotency-Key': 'x' },
    );
  });
});
