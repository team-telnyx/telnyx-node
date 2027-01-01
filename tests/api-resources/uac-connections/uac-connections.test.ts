// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import Telnyx from 'telnyx';

const client = new Telnyx({
  apiKey: 'My API Key',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
});

describe('resource uacConnections', () => {
  // Mock server tests are disabled
  test.skip('list', async () => {
    const responsePromise = client.uacConnections.list();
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
      client.uacConnections.list(
        {
          filter: {
            connection_name: { contains: 'contains' },
            fqdn: 'fqdn',
            outbound_voice_profile_id: '1293384261075731499',
          },
          'page[number]': 0,
          'page[size]': 0,
          sort: 'connection_name',
        },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(Telnyx.NotFoundError);
  });

  // Mock server tests are disabled
  test.skip('create: only required params', async () => {
    const responsePromise = client.uacConnections.create({ connection_name: 'my name' });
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
    const response = await client.uacConnections.create({
      connection_name: 'my name',
      active: true,
      anchorsite_override: 'Latency',
      android_push_credential_id: '06b09dfd-7154-4980-8b75-cebf7a9d4f8e',
      bridge_generate_comfort_noise_on_cn: false,
      call_cost_in_webhooks: false,
      confirm_blind_transfer: false,
      default_on_hold_comfort_noise_enabled: false,
      dtmf_type: 'RFC 2833',
      encode_contact_header_enabled: true,
      encrypted_media: 'SRTP',
      external_uac_settings: {
        auth_username: 'auth8492',
        expiration_sec: 600,
        from_user: '8492',
        outbound_proxy: 'outbound.sip-pbx.acme.example:5061',
        password: 'testtesttest',
        proxy: 'sip-pbx.acme.example',
        secure_media: 'auto',
        transport: 'TLS',
        user_agent: 'Telnyx-Usage-Voice-Trunk/1.0',
        username: 'ext8492',
      },
      inbound: {
        ani_number_format: '+E.164',
        channel_limit: 10,
        codecs: ['G722'],
        default_routing_method: 'sequential',
        dnis_number_format: '+e164',
        generate_ringback_tone: true,
        isup_headers_enabled: true,
        prack_enabled: true,
        shaken_stir_enabled: true,
        simultaneous_ringing: 'disabled',
        sip_compact_headers_enabled: true,
        sip_region: 'US',
        timeout_1xx_secs: 10,
        timeout_2xx_secs: 20,
      },
      internal_uac_settings: { destination_uri: '14155550123@acme.sip.telnyx.com' },
      ios_push_credential_id: 'ec0c8e5d-439e-4620-a0c1-9d9c8d02a836',
      jitter_buffer: {
        enable_jitter_buffer: true,
        jitterbuffer_msec_max: 200,
        jitterbuffer_msec_min: 60,
      },
      noise_suppression: 'both',
      noise_suppression_details: { attenuation_limit: 80, engine: 'deep_filter_net' },
      onnet_t38_passthrough_enabled: true,
      outbound: {
        ani_override: 'always',
        ani_override_type: 'always',
        call_parking_enabled: true,
        channel_limit: 10,
        generate_ringback_tone: true,
        instant_ringback_enabled: true,
        localization: 'US',
        outbound_voice_profile_id: '1293384261075731499',
        t38_reinvite_source: 'customer',
      },
      password: 'my123secure456password789',
      rtcp_settings: {
        capture_enabled: true,
        port: 'rtcp-mux',
        report_frequency_secs: 10,
      },
      sip_uri_calling_preference: 'disabled',
      tags: ['tag1', 'tag2'],
      user_name: 'myusername123',
      webhook_api_version: '1',
      webhook_event_failover_url: 'https://failover.example.com',
      webhook_event_url: 'https://example.com',
      webhook_timeout_secs: 25,
    });
  });

  // Mock server tests are disabled
  test.skip('delete', async () => {
    const responsePromise = client.uacConnections.delete('id');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('retrieve', async () => {
    const responsePromise = client.uacConnections.retrieve('id');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('update', async () => {
    const responsePromise = client.uacConnections.update('id', {});
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });
});
