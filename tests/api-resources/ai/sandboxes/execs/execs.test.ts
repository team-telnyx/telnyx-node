// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import Telnyx from 'telnyx';

const client = new Telnyx({
  apiKey: 'My API Key',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
});

describe('resource execs', () => {
  // Mock server tests are disabled
  test.skip('list', async () => {
    const responsePromise = client.ai.sandboxes.execs.list('sb-0192f1c2-7a4b-7c3e-9d1e-2f3a4b5c6d7e');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('list: request options and params are passed correctly', async () => {
    // ensure the request options are being passed correctly by passing an invalid HTTP method in order to cause an error
    await expect(
      client.ai.sandboxes.execs.list(
        'sb-0192f1c2-7a4b-7c3e-9d1e-2f3a4b5c6d7e',
        {
          'page[number]': 1,
          'page[size]': 1,
          status: ['starting'],
        },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(Telnyx.NotFoundError);
  });

  // Mock server tests are disabled
  test.skip('create: only required params', async () => {
    const responsePromise = client.ai.sandboxes.execs.create('sb-0192f1c2-7a4b-7c3e-9d1e-2f3a4b5c6d7e', {
      command: ['python', 'evaluate.py', '--split', 'test'],
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('create: required and optional params', async () => {
    const response = await client.ai.sandboxes.execs.create('sb-0192f1c2-7a4b-7c3e-9d1e-2f3a4b5c6d7e', {
      command: ['python', 'evaluate.py', '--split', 'test'],
      env: { LOG_LEVEL: 'info' },
      timeout: 3600,
      workdir: '/app',
      'Idempotency-Key': 'x',
    });
  });

  // Mock server tests are disabled
  test.skip('retrieve: only required params', async () => {
    const responsePromise = client.ai.sandboxes.execs.retrieve('exec-0192f1c9-3e2a-7b1d-8c4f-5a6b7c8d9e0f', {
      sandbox_id: 'sb-0192f1c2-7a4b-7c3e-9d1e-2f3a4b5c6d7e',
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('retrieve: required and optional params', async () => {
    const response = await client.ai.sandboxes.execs.retrieve('exec-0192f1c9-3e2a-7b1d-8c4f-5a6b7c8d9e0f', {
      sandbox_id: 'sb-0192f1c2-7a4b-7c3e-9d1e-2f3a4b5c6d7e',
      wait: 0,
    });
  });

  // Mock server tests are disabled
  test.skip('kill: only required params', async () => {
    const responsePromise = client.ai.sandboxes.execs.kill('exec-0192f1c9-3e2a-7b1d-8c4f-5a6b7c8d9e0f', {
      sandbox_id: 'sb-0192f1c2-7a4b-7c3e-9d1e-2f3a4b5c6d7e',
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('kill: required and optional params', async () => {
    const response = await client.ai.sandboxes.execs.kill('exec-0192f1c9-3e2a-7b1d-8c4f-5a6b7c8d9e0f', {
      sandbox_id: 'sb-0192f1c2-7a4b-7c3e-9d1e-2f3a4b5c6d7e',
      signal: 'SIGTERM',
      'Idempotency-Key': 'x',
    });
  });
});
