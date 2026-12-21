// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import Telnyx from 'telnyx';

const client = new Telnyx({
  apiKey: 'My API Key',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
});

describe('resource caCertificates', () => {
  // Mock server tests are disabled
  test.skip('list', async () => {
    const responsePromise = client.agentGateways.caCertificates.list('4c11a359-ce65-4daf-b754-af9e2f321c20');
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
      client.agentGateways.caCertificates.list(
        '4c11a359-ce65-4daf-b754-af9e2f321c20',
        { 'page[number]': 1, 'page[size]': 1 },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(Telnyx.NotFoundError);
  });

  // Mock server tests are disabled
  test.skip('create: only required params', async () => {
    const responsePromise = client.agentGateways.caCertificates.create(
      '4c11a359-ce65-4daf-b754-af9e2f321c20',
      { certificate: '-----BEGIN CERTIFICATE-----\nMIID...\n-----END CERTIFICATE-----\n', name: 'corp-ca' },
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
    const response = await client.agentGateways.caCertificates.create(
      '4c11a359-ce65-4daf-b754-af9e2f321c20',
      { certificate: '-----BEGIN CERTIFICATE-----\nMIID...\n-----END CERTIFICATE-----\n', name: 'corp-ca' },
    );
  });

  // Mock server tests are disabled
  test.skip('delete: only required params', async () => {
    const responsePromise = client.agentGateways.caCertificates.delete(
      '57be77cf-dd91-4fe6-8465-7f9d92bfec59',
      { instance_id: '4c11a359-ce65-4daf-b754-af9e2f321c20' },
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
    const response = await client.agentGateways.caCertificates.delete(
      '57be77cf-dd91-4fe6-8465-7f9d92bfec59',
      { instance_id: '4c11a359-ce65-4daf-b754-af9e2f321c20' },
    );
  });

  // Mock server tests are disabled
  test.skip('retrieve: only required params', async () => {
    const responsePromise = client.agentGateways.caCertificates.retrieve(
      '57be77cf-dd91-4fe6-8465-7f9d92bfec59',
      { instance_id: '4c11a359-ce65-4daf-b754-af9e2f321c20' },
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
  test.skip('retrieve: required and optional params', async () => {
    const response = await client.agentGateways.caCertificates.retrieve(
      '57be77cf-dd91-4fe6-8465-7f9d92bfec59',
      { instance_id: '4c11a359-ce65-4daf-b754-af9e2f321c20' },
    );
  });
});
