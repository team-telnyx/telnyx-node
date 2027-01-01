// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import Telnyx from 'telnyx';

const client = new Telnyx({
  apiKey: 'My API Key',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
});

describe('resource sandboxes', () => {
  // Mock server tests are disabled
  test.skip('list', async () => {
    const responsePromise = client.ai.sandboxes.list();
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
      client.ai.sandboxes.list(
        {
          name: 'name',
          'page[number]': 1,
          'page[size]': 1,
          state: ['queued'],
          tag: { foo: 'string' },
        },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(Telnyx.NotFoundError);
  });

  // Mock server tests are disabled
  test.skip('create: only required params', async () => {
    const responsePromise = client.ai.sandboxes.create({
      gpu: { count: 8, type: 'B300' },
      image: { ref: 'ghcr.io/acme/trainer:1.4' },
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
    const response = await client.ai.sandboxes.create({
      gpu: { count: 8, type: 'B300' },
      image: { ref: 'ghcr.io/acme/trainer:1.4' },
      block_network: true,
      cidr_allowlist: ['string'],
      command: ['python', 'train.py'],
      env: { EPOCHS: '3' },
      idle_timeout: 1,
      log_bucket: '36.9',
      name: 'train-run-42',
      queue_timeout: 1800,
      readiness_probe: { tcp_port: 1, exec: null },
      secrets: ['_1k__0'],
      tags: { project: 'llm-ft' },
      timeout: 36000,
      workdir: '/app',
      'Idempotency-Key': 'x',
    });
  });

  // Mock server tests are disabled
  test.skip('retrieve', async () => {
    const responsePromise = client.ai.sandboxes.retrieve('sb-0192f1c2-7a4b-7c3e-9d1e-2f3a4b5c6d7e');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('update: only required params', async () => {
    const responsePromise = client.ai.sandboxes.update('sb-0192f1c2-7a4b-7c3e-9d1e-2f3a4b5c6d7e', {
      tags: { project: 'llm-ft', stage: 'eval' },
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
    const response = await client.ai.sandboxes.update('sb-0192f1c2-7a4b-7c3e-9d1e-2f3a4b5c6d7e', {
      tags: { project: 'llm-ft', stage: 'eval' },
      'Idempotency-Key': 'x',
    });
  });

  // Mock server tests are disabled
  test.skip('retrieveLogs', async () => {
    const responsePromise = client.ai.sandboxes.retrieveLogs('sb-0192f1c2-7a4b-7c3e-9d1e-2f3a4b5c6d7e');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('retrieveLogs: request options and params are passed correctly', async () => {
    // ensure the request options are being passed correctly by passing an invalid HTTP method in order to cause an error
    await expect(
      client.ai.sandboxes.retrieveLogs(
        'sb-0192f1c2-7a4b-7c3e-9d1e-2f3a4b5c6d7e',
        {
          follow: true,
          'page[after]': 'page[after]',
          'page[size]': 1,
          stream: 'stdout',
          'Last-Event-ID': 'Last-Event-ID',
        },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(Telnyx.NotFoundError);
  });

  // Mock server tests are disabled
  test.skip('retrieveMetrics', async () => {
    const responsePromise = client.ai.sandboxes.retrieveMetrics('sb-0192f1c2-7a4b-7c3e-9d1e-2f3a4b5c6d7e');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('retrieveMetrics: request options and params are passed correctly', async () => {
    // ensure the request options are being passed correctly by passing an invalid HTTP method in order to cause an error
    await expect(
      client.ai.sandboxes.retrieveMetrics(
        'sb-0192f1c2-7a4b-7c3e-9d1e-2f3a4b5c6d7e',
        { from: '2019-12-27T18:11:19.117Z', to: '2019-12-27T18:11:19.117Z' },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(Telnyx.NotFoundError);
  });

  // Mock server tests are disabled
  test.skip('terminate', async () => {
    const responsePromise = client.ai.sandboxes.terminate('sb-0192f1c2-7a4b-7c3e-9d1e-2f3a4b5c6d7e');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('terminate: request options and params are passed correctly', async () => {
    // ensure the request options are being passed correctly by passing an invalid HTTP method in order to cause an error
    await expect(
      client.ai.sandboxes.terminate(
        'sb-0192f1c2-7a4b-7c3e-9d1e-2f3a4b5c6d7e',
        { 'Idempotency-Key': 'x' },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(Telnyx.NotFoundError);
  });

  // Mock server tests are disabled
  test.skip('retrieveWait', async () => {
    const responsePromise = client.ai.sandboxes.retrieveWait('sb-0192f1c2-7a4b-7c3e-9d1e-2f3a4b5c6d7e');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('retrieveWait: request options and params are passed correctly', async () => {
    // ensure the request options are being passed correctly by passing an invalid HTTP method in order to cause an error
    await expect(
      client.ai.sandboxes.retrieveWait(
        'sb-0192f1c2-7a4b-7c3e-9d1e-2f3a4b5c6d7e',
        { timeout: 0 },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(Telnyx.NotFoundError);
  });
});
