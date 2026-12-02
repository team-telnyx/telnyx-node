// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import Telnyx from 'telnyx';

const client = new Telnyx({
  apiKey: 'My API Key',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
});

describe('resource statements', () => {
  // Mock server tests are disabled
  test.skip('list', async () => {
    const responsePromise = client.iam.roles.statements.list('8c4a9715-0246-4c6f-9eca-390e13bd8af0');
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
      client.iam.roles.statements.list(
        '8c4a9715-0246-4c6f-9eca-390e13bd8af0',
        { 'page[number]': 1, 'page[size]': 1 },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(Telnyx.NotFoundError);
  });

  // Mock server tests are disabled
  test.skip('create: only required params', async () => {
    const responsePromise = client.iam.roles.statements.create('8c4a9715-0246-4c6f-9eca-390e13bd8af0', {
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
    const response = await client.iam.roles.statements.create('8c4a9715-0246-4c6f-9eca-390e13bd8af0', {
      actions: ['phone_numbers.list', 'number_order.create', 'number.update'],
      conditions: { ip: ['string'] },
      effect: 'allow',
    });
  });

  // Mock server tests are disabled
  test.skip('delete: only required params', async () => {
    const responsePromise = client.iam.roles.statements.delete('a52c8e71-3d94-4f0b-b6e2-9c17d4f8a023', {
      role_id: '8c4a9715-0246-4c6f-9eca-390e13bd8af0',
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
    const response = await client.iam.roles.statements.delete('a52c8e71-3d94-4f0b-b6e2-9c17d4f8a023', {
      role_id: '8c4a9715-0246-4c6f-9eca-390e13bd8af0',
    });
  });

  // Mock server tests are disabled
  test.skip('update: only required params', async () => {
    const responsePromise = client.iam.roles.statements.update('f319340f-b0f0-4c3e-a0e5-d5f65bc1bc4a', {
      role_id: '8c4a9715-0246-4c6f-9eca-390e13bd8af0',
      actions: ['number.*', 'number_order.*', 'phone_numbers.list'],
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
    const response = await client.iam.roles.statements.update('f319340f-b0f0-4c3e-a0e5-d5f65bc1bc4a', {
      role_id: '8c4a9715-0246-4c6f-9eca-390e13bd8af0',
      actions: ['number.*', 'number_order.*', 'phone_numbers.list'],
      effect: 'allow',
      conditions: { ip: ['string'] },
    });
  });
});
