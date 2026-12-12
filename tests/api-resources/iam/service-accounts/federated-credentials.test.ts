// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import Telnyx from 'telnyx';

const client = new Telnyx({
  apiKey: 'My API Key',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
});

describe('resource federatedCredentials', () => {
  // Mock server tests are disabled
  test.skip('list', async () => {
    const responsePromise = client.iam.serviceAccounts.federatedCredentials.list(
      'e6cd1ff6-6e3a-4ff3-88d5-2234142c1df2',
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
  test.skip('list: request options and params are passed correctly', async () => {
    // ensure the request options are being passed correctly by passing an invalid HTTP method in order to cause an error
    await expect(
      client.iam.serviceAccounts.federatedCredentials.list(
        'e6cd1ff6-6e3a-4ff3-88d5-2234142c1df2',
        { 'page[number]': 1, 'page[size]': 1 },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(Telnyx.NotFoundError);
  });

  // Mock server tests are disabled
  test.skip('create: only required params', async () => {
    const responsePromise = client.iam.serviceAccounts.federatedCredentials.create(
      'e6cd1ff6-6e3a-4ff3-88d5-2234142c1df2',
      {
        params: { owner: 'acme', repository: 'voice-ivr' },
        type: 'github',
      },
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
    const response = await client.iam.serviceAccounts.federatedCredentials.create(
      'e6cd1ff6-6e3a-4ff3-88d5-2234142c1df2',
      {
        params: {
          owner: 'acme',
          repository: 'voice-ivr',
          ref: 'refs/heads/main',
        },
        type: 'github',
      },
    );
  });

  // Mock server tests are disabled
  test.skip('delete: only required params', async () => {
    const responsePromise = client.iam.serviceAccounts.federatedCredentials.delete(
      '7c9e6679-7425-40de-944b-e07fc1f90ae7',
      { id: 'e6cd1ff6-6e3a-4ff3-88d5-2234142c1df2' },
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
  test.skip('delete: required and optional params', async () => {
    const response = await client.iam.serviceAccounts.federatedCredentials.delete(
      '7c9e6679-7425-40de-944b-e07fc1f90ae7',
      { id: 'e6cd1ff6-6e3a-4ff3-88d5-2234142c1df2' },
    );
  });
});
