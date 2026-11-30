// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import Telnyx from 'telnyx';

const client = new Telnyx({
  apiKey: 'My API Key',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
});

describe('resource externalVetting', () => {
  // Mock server tests are disabled
  test.skip('list', async () => {
    const responsePromise = client.messaging10dlc.brand.externalVetting.list('brandId');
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
      client.messaging10dlc.brand.externalVetting.list(
        'brandId',
        { vettingStatus: ['PENDING'] },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(Telnyx.NotFoundError);
  });

  // Mock server tests are disabled
  test.skip('order: only required params', async () => {
    const responsePromise = client.messaging10dlc.brand.externalVetting.order('brandId', {
      evpId: 'Evpid',
      vettingClass: 'Vettingclass',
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
  test.skip('order: required and optional params', async () => {
    const response = await client.messaging10dlc.brand.externalVetting.order('brandId', {
      evpId: 'Evpid',
      vettingClass: 'Vettingclass',
    });
  });

  // Mock server tests are disabled
  test.skip('imports: only required params', async () => {
    const responsePromise = client.messaging10dlc.brand.externalVetting.imports('brandId', {
      evpId: 'Evpid',
      vettingId: 'Vettingid',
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
  test.skip('imports: required and optional params', async () => {
    const response = await client.messaging10dlc.brand.externalVetting.imports('brandId', {
      evpId: 'Evpid',
      vettingId: 'Vettingid',
      vettingToken: 'Vettingtoken',
    });
  });
});
