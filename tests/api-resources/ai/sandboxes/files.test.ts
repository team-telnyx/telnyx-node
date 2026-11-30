// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import Telnyx, { toFile } from 'telnyx';

const client = new Telnyx({
  apiKey: 'My API Key',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
});

describe('resource files', () => {
  // Mock server tests are disabled
  test.skip('deleteAll: only required params', async () => {
    const responsePromise = client.ai.sandboxes.files.deleteAll('sb-0192f1c2-7a4b-7c3e-9d1e-2f3a4b5c6d7e', {
      path: '/',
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
  test.skip('deleteAll: required and optional params', async () => {
    const response = await client.ai.sandboxes.files.deleteAll('sb-0192f1c2-7a4b-7c3e-9d1e-2f3a4b5c6d7e', {
      path: '/',
      recursive: true,
      'Idempotency-Key': 'x',
    });
  });

  // Mock server tests are disabled
  test.skip('list: only required params', async () => {
    const responsePromise = client.ai.sandboxes.files.list('sb-0192f1c2-7a4b-7c3e-9d1e-2f3a4b5c6d7e', {
      path: '/',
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
  test.skip('list: required and optional params', async () => {
    const response = await client.ai.sandboxes.files.list('sb-0192f1c2-7a4b-7c3e-9d1e-2f3a4b5c6d7e', {
      path: '/',
      list: true,
      'page[number]': 1,
      'page[size]': 1,
    });
  });

  // Mock server tests are disabled
  test.skip('create: only required params', async () => {
    const responsePromise = client.ai.sandboxes.files.create(
      'sb-0192f1c2-7a4b-7c3e-9d1e-2f3a4b5c6d7e',
      await toFile(Buffer.from('Example data'), 'README.md'),
      { path: '/' },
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
  test.skip('create: required and optional params', async () => {
    const response = await client.ai.sandboxes.files.create(
      'sb-0192f1c2-7a4b-7c3e-9d1e-2f3a4b5c6d7e',
      await toFile(Buffer.from('Example data'), 'README.md'),
      {
        path: '/',
        directory: true,
        'Idempotency-Key': 'x',
      },
    );
  });
});
