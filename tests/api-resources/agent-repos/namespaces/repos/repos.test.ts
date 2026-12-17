// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import Telnyx from 'telnyx';

const client = new Telnyx({
  apiKey: 'My API Key',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
});

describe('resource repos', () => {
  // Mock server tests are disabled
  test.skip('list', async () => {
    const responsePromise = client.agentRepos.namespaces.repos.list('namespace');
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
      client.agentRepos.namespaces.repos.list(
        'namespace',
        {
          cursor: 'cursor',
          direction: 'asc',
          limit: 1,
          search: 'search',
          sort: 'created_at',
        },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(Telnyx.NotFoundError);
  });

  // Mock server tests are disabled
  test.skip('create: only required params', async () => {
    const responsePromise = client.agentRepos.namespaces.repos.create('namespace', { name: 'run-42' });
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
    const response = await client.agentRepos.namespaces.repos.create('namespace', {
      name: 'run-42',
      default_branch: 'default_branch',
      description: 'Workspace for run 42',
      read_only: true,
    });
  });

  // Mock server tests are disabled
  test.skip('delete: only required params', async () => {
    const responsePromise = client.agentRepos.namespaces.repos.delete('name', { namespace: 'namespace' });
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
    const response = await client.agentRepos.namespaces.repos.delete('name', { namespace: 'namespace' });
  });

  // Mock server tests are disabled
  test.skip('retrieve: only required params', async () => {
    const responsePromise = client.agentRepos.namespaces.repos.retrieve('name', { namespace: 'namespace' });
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
    const response = await client.agentRepos.namespaces.repos.retrieve('name', { namespace: 'namespace' });
  });

  // Mock server tests are disabled
  test.skip('update: only required params', async () => {
    const responsePromise = client.agentRepos.namespaces.repos.update('name', { namespace: 'namespace' });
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
    const response = await client.agentRepos.namespaces.repos.update('name', {
      namespace: 'namespace',
      default_branch: 'default_branch',
      description: 'description',
      read_only: true,
    });
  });

  // Mock server tests are disabled
  test.skip('retrieveBlob: required and optional params', async () => {
    const response = await client.agentRepos.namespaces.repos.retrieveBlob(
      'ecc2efdd09bd231a9ad9bd2aada37aa7ccc3d38a',
      { namespace: 'namespace', name: 'name' },
    );
  });

  // Mock server tests are disabled
  test.skip('retrieveGet: only required params', async () => {
    const responsePromise = client.agentRepos.namespaces.repos.retrieveGet(
      'ecc2efdd09bd231a9ad9bd2aada37aa7ccc3d38a',
      { namespace: 'namespace', name: 'name' },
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
  test.skip('retrieveGet: required and optional params', async () => {
    const response = await client.agentRepos.namespaces.repos.retrieveGet(
      'ecc2efdd09bd231a9ad9bd2aada37aa7ccc3d38a',
      { namespace: 'namespace', name: 'name' },
    );
  });

  // Mock server tests are disabled
  test.skip('commits: only required params', async () => {
    const responsePromise = client.agentRepos.namespaces.repos.commits('name', {
      namespace: 'namespace',
      author: { email: 'agent@example.com', name: 'agent' },
      branch: 'main',
      changes: [{ path: 'config.json' }],
      message: 'Add config',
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
  test.skip('commits: required and optional params', async () => {
    const response = await client.agentRepos.namespaces.repos.commits('name', {
      namespace: 'namespace',
      author: { email: 'agent@example.com', name: 'agent' },
      branch: 'main',
      changes: [
        {
          path: 'config.json',
          content_base64: 'eyJkZWJ1ZyI6IHRydWV9Cg==',
          delete: true,
          executable: true,
        },
      ],
      message: 'Add config',
      expected_head: 'expected_head',
    });
  });

  // Mock server tests are disabled
  test.skip('compact: only required params', async () => {
    const responsePromise = client.agentRepos.namespaces.repos.compact('name', { namespace: 'namespace' });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('compact: required and optional params', async () => {
    const response = await client.agentRepos.namespaces.repos.compact('name', { namespace: 'namespace' });
  });

  // Mock server tests are disabled
  test.skip('retrieveFile: required and optional params', async () => {
    const response = await client.agentRepos.namespaces.repos.retrieveFile('name', {
      namespace: 'namespace',
      path: 'path',
      ref: 'ref',
    });
  });

  // Mock server tests are disabled
  test.skip('fork: only required params', async () => {
    const responsePromise = client.agentRepos.namespaces.repos.fork('name', {
      namespace: 'namespace',
      name: 'run-43',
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
  test.skip('fork: required and optional params', async () => {
    const response = await client.agentRepos.namespaces.repos.fork('name', {
      namespace: 'namespace',
      name: 'run-43',
      default_branch_only: true,
      description: 'description',
      read_only: true,
    });
  });

  // Mock server tests are disabled
  test.skip('import: only required params', async () => {
    const responsePromise = client.agentRepos.namespaces.repos.import('name', { namespace: 'namespace' });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('import: required and optional params', async () => {
    const response = await client.agentRepos.namespaces.repos.import('name', {
      namespace: 'namespace',
      branch: 'branch',
      depth: 1,
      github: 'pallets/flask',
      read_only: true,
      url: 'url',
    });
  });

  // Mock server tests are disabled
  test.skip('retrieveLog: only required params', async () => {
    const responsePromise = client.agentRepos.namespaces.repos.retrieveLog('name', {
      namespace: 'namespace',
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
  test.skip('retrieveLog: required and optional params', async () => {
    const response = await client.agentRepos.namespaces.repos.retrieveLog('name', {
      namespace: 'namespace',
      limit: 1,
      offset: 0,
      ref: 'ref',
    });
  });

  // Mock server tests are disabled
  test.skip('retrieveRaw: required and optional params', async () => {
    const response = await client.agentRepos.namespaces.repos.retrieveRaw('name', {
      namespace: 'namespace',
      ref: 'ref',
      path: 'path',
    });
  });

  // Mock server tests are disabled
  test.skip('retrieveRefs: only required params', async () => {
    const responsePromise = client.agentRepos.namespaces.repos.retrieveRefs('name', {
      namespace: 'namespace',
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
  test.skip('retrieveRefs: required and optional params', async () => {
    const response = await client.agentRepos.namespaces.repos.retrieveRefs('name', {
      namespace: 'namespace',
    });
  });

  // Mock server tests are disabled
  test.skip('retrieveTokens: only required params', async () => {
    const responsePromise = client.agentRepos.namespaces.repos.retrieveTokens('name', {
      namespace: 'namespace',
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
  test.skip('retrieveTokens: required and optional params', async () => {
    const response = await client.agentRepos.namespaces.repos.retrieveTokens('name', {
      namespace: 'namespace',
      'page[number]': 1,
      'page[size]': 1,
      state: 'active',
    });
  });

  // Mock server tests are disabled
  test.skip('retrieveGet3: only required params', async () => {
    const responsePromise = client.agentRepos.namespaces.repos.retrieveGet3(
      'ecc2efdd09bd231a9ad9bd2aada37aa7ccc3d38a',
      { namespace: 'namespace', name: 'name' },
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
  test.skip('retrieveGet3: required and optional params', async () => {
    const response = await client.agentRepos.namespaces.repos.retrieveGet3(
      'ecc2efdd09bd231a9ad9bd2aada37aa7ccc3d38a',
      { namespace: 'namespace', name: 'name' },
    );
  });
});
