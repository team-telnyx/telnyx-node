// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import Telnyx from 'telnyx';

const client = new Telnyx({
  apiKey: 'My API Key',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
});

describe('resource scopes', () => {
  // Mock server tests are disabled
  test.skip('list', async () => {
    const responsePromise = client.iam.apiKeys.scopes.list('KEY019A6C2E5B7D4F1A8C3E9B0D2F4A6C8E');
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
      client.iam.apiKeys.scopes.list(
        'KEY019A6C2E5B7D4F1A8C3E9B0D2F4A6C8E',
        { 'page[number]': 1, 'page[size]': 1 },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(Telnyx.NotFoundError);
  });

  // Mock server tests are disabled
  test.skip('create: only required params', async () => {
    const responsePromise = client.iam.apiKeys.scopes.create('KEY019A6C2E5B7D4F1A8C3E9B0D2F4A6C8E', {
      actions: ['phone_numbers.list', 'number_order.create', 'number.update'],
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
    const response = await client.iam.apiKeys.scopes.create('KEY019A6C2E5B7D4F1A8C3E9B0D2F4A6C8E', {
      actions: ['phone_numbers.list', 'number_order.create', 'number.update'],
      effect: 'allow',
    });
  });

  // Mock server tests are disabled
  test.skip('delete: only required params', async () => {
    const responsePromise = client.iam.apiKeys.scopes.delete('9e4a1c7b-2d58-4f63-a0b9-3c6e8d1f5a27', {
      id: 'KEY019A6C2E5B7D4F1A8C3E9B0D2F4A6C8E',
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
  test.skip('delete: required and optional params', async () => {
    const response = await client.iam.apiKeys.scopes.delete('9e4a1c7b-2d58-4f63-a0b9-3c6e8d1f5a27', {
      id: 'KEY019A6C2E5B7D4F1A8C3E9B0D2F4A6C8E',
    });
  });

  // Mock server tests are disabled
  test.skip('update: only required params', async () => {
    const responsePromise = client.iam.apiKeys.scopes.update('5d2e8f14-6a37-4b9c-8e01-7f3a9c2d4b66', {
      id: 'KEY019A6C2E5B7D4F1A8C3E9B0D2F4A6C8E',
      actions: ['phone_numbers.list', 'number_order.*'],
      effect: 'allow',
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
  test.skip('update: required and optional params', async () => {
    const response = await client.iam.apiKeys.scopes.update('5d2e8f14-6a37-4b9c-8e01-7f3a9c2d4b66', {
      id: 'KEY019A6C2E5B7D4F1A8C3E9B0D2F4A6C8E',
      actions: ['phone_numbers.list', 'number_order.*'],
      effect: 'allow',
    });
  });
});
