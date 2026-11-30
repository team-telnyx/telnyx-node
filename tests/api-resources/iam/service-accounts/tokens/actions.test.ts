// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import Telnyx from 'telnyx';

const client = new Telnyx({
  apiKey: 'My API Key',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
});

describe('resource actions', () => {
  // Mock server tests are disabled
  test.skip('activate: only required params', async () => {
    const responsePromise = client.iam.serviceAccounts.tokens.actions.activate(
      'SAT01A1D0299A618C233DCFFB31B8490913',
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
  test.skip('activate: required and optional params', async () => {
    const response = await client.iam.serviceAccounts.tokens.actions.activate(
      'SAT01A1D0299A618C233DCFFB31B8490913',
      { id: 'e6cd1ff6-6e3a-4ff3-88d5-2234142c1df2' },
    );
  });

  // Mock server tests are disabled
  test.skip('deactivate: only required params', async () => {
    const responsePromise = client.iam.serviceAccounts.tokens.actions.deactivate(
      'SAT01A1D0299A618C233DCFFB31B8490913',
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
  test.skip('deactivate: required and optional params', async () => {
    const response = await client.iam.serviceAccounts.tokens.actions.deactivate(
      'SAT01A1D0299A618C233DCFFB31B8490913',
      { id: 'e6cd1ff6-6e3a-4ff3-88d5-2234142c1df2' },
    );
  });
});
