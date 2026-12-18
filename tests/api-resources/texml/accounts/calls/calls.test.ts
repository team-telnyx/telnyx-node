// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import Telnyx from 'telnyx';

const client = new Telnyx({
  apiKey: 'My API Key',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
});

describe('resource calls', () => {
  // Mock server tests are disabled
  test.skip('retrieveCalls', async () => {
    const responsePromise = client.texml.accounts.calls.retrieveCalls('f5586561-8ff0-4291-a51b-c7dfe4139ff9');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('retrieveCalls: request options and params are passed correctly', async () => {
    // ensure the request options are being passed correctly by passing an invalid HTTP method in order to cause an error
    await expect(
      client.texml.accounts.calls.retrieveCalls(
        'f5586561-8ff0-4291-a51b-c7dfe4139ff9',
        {
          EndTime: 'EndTime',
          EndTime_lt: 'EndTime<',
          EndTime_gt: 'EndTime>',
          From: 'From',
          Page: 0,
          PageSize: 0,
          PageToken: 'PageToken',
          StartTime: 'StartTime',
          StartTime_lt: 'StartTime<',
          StartTime_gt: 'StartTime>',
          Status: 'canceled',
          To: 'To',
        },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(Telnyx.NotFoundError);
  });

  // Mock server tests are disabled
  test.skip('calls: only required params', async () => {
    const responsePromise = client.texml.accounts.calls.calls('f5586561-8ff0-4291-a51b-c7dfe4139ff9', {
      body: { Url: 'https://www.example.com/texml.xml' },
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
  test.skip('calls: required and optional params', async () => {
    const response = await client.texml.accounts.calls.calls('f5586561-8ff0-4291-a51b-c7dfe4139ff9', {
      body: {
        Url: 'https://www.example.com/texml.xml',
        ApplicationSid: '1293384261075731499',
        AsyncAmd: true,
        AsyncAmdStatusCallback: 'https://www.example.com/callback',
        AsyncAmdStatusCallbackMethod: 'GET',
        CallerId: 'Info',
        CancelPlaybackOnDetectMessageEnd: false,
        CancelPlaybackOnMachineDetection: false,
        CustomHeaders: [{ name: 'X-Custom-Header', value: 'custom-value' }],
        DeepfakeDetection: 'Enable',
        DeepfakeDetectionCallbackMethod: 'GET',
        DeepfakeDetectionCallbackUrl: 'https://www.example.com/deepfake-callback',
        DetectionMode: 'Premium',
        FallbackUrl: 'https://www.example.com/instructions-fallback.xml',
        From: '+13120001234',
        MachineDetection: 'Enable',
        MachineDetectionBeepMaxFrequency: 2000,
        MachineDetectionBeepMinFrequency: 550,
        MachineDetectionBeepMinToneDuration: 300,
        MachineDetectionBeepProfile: 'freq_only',
        MachineDetectionBeepSpectralConfirmation: true,
        MachineDetectionBeepSpectralMinPurity: 0.8,
        MachineDetectionBeepSpectralRejectFaxCng: true,
        MachineDetectionBeepSpectralWindow: 100,
        MachineDetectionPromptEndTimeout: 30000,
        MachineDetectionSilenceTimeout: 2000,
        MachineDetectionSpeechEndThreshold: 2000,
        MachineDetectionSpeechThreshold: 2000,
        MachineDetectionTimeout: 5000,
        MediaEncryption: 'disabled',
        PreferredCodecs: 'PCMA,PCMU',
        Record: false,
        RecordingChannels: 'dual',
        RecordingRedaction: 'pci,pii',
        RecordingStatusCallback: 'https://example.com/recording_status_callback',
        RecordingStatusCallbackEvent: 'in-progress completed absent',
        RecordingStatusCallbackMethod: 'GET',
        RecordingTimeout: 5,
        RecordingTrack: 'inbound',
        SendDigits: 'wwww1234#',
        SendRecordingUrl: false,
        SipAuthPassword: '1234',
        SipAuthUsername: 'user',
        SipRegion: 'Canada',
        StatusCallback: 'https://www.example.com/statuscallback-listener',
        StatusCallbackEvent: 'initiated answered',
        StatusCallbackMethod: 'GET',
        StreamAuthToken: 'your-auth-token',
        StreamBidirectionalCodec: 'G722',
        StreamBidirectionalMode: 'rtp',
        StreamBidirectionalSamplingRate: 16000,
        StreamCodec: 'PCMA',
        StreamEstablishBeforeCallOriginate: true,
        StreamTrack: 'both_tracks',
        StreamUrl: 'wss://www.example.com/websocket',
        SuperviseCallSid: 'v3:MdI91X4lWFEs7IgbBEOT9M4AigoY08M0WWZFISt1Yw2axZ_IiE4pqg',
        SupervisingRole: 'monitor',
        Texml: 'Texml',
        TimeLimit: 3600,
        Timeout: 60,
        To: '+13121230000',
        Trim: 'trim-silence',
        UrlMethod: 'GET',
      },
    });
  });

  // Mock server tests are disabled
  test.skip('retrieve: only required params', async () => {
    const responsePromise = client.texml.accounts.calls.retrieve('call_sid', {
      account_sid: 'f5586561-8ff0-4291-a51b-c7dfe4139ff9',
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
  test.skip('retrieve: required and optional params', async () => {
    const response = await client.texml.accounts.calls.retrieve('call_sid', {
      account_sid: 'f5586561-8ff0-4291-a51b-c7dfe4139ff9',
    });
  });

  // Mock server tests are disabled
  test.skip('update: only required params', async () => {
    const responsePromise = client.texml.accounts.calls.update('call_sid', {
      account_sid: 'f5586561-8ff0-4291-a51b-c7dfe4139ff9',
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
    const response = await client.texml.accounts.calls.update('call_sid', {
      account_sid: 'f5586561-8ff0-4291-a51b-c7dfe4139ff9',
      FallbackMethod: 'GET',
      FallbackUrl: 'https://www.example.com/intruction-c.xml',
      Method: 'GET',
      Status: 'completed',
      StatusCallback: 'https://www.example.com/callback',
      StatusCallbackMethod: 'GET',
      Texml: '<?xml version="1.0" encoding="UTF-8"?><Response><Say>Hello</Say></Response>',
      Url: 'https://www.example.com/intruction-b.xml',
    });
  });

  // Mock server tests are disabled
  test.skip('siprecJson: only required params', async () => {
    const responsePromise = client.texml.accounts.calls.siprecJson('call_sid', {
      account_sid: 'f5586561-8ff0-4291-a51b-c7dfe4139ff9',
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
  test.skip('siprecJson: required and optional params', async () => {
    const response = await client.texml.accounts.calls.siprecJson('call_sid', {
      account_sid: 'f5586561-8ff0-4291-a51b-c7dfe4139ff9',
      ConnectorName: 'my_connector',
      IncludeMetadataCustomHeaders: true,
      Name: 'my_siprec_session',
      Secure: true,
      SessionTimeoutSecs: 900,
      SipTransport: 'tcp',
      StatusCallback: 'https://www.example.com/callback',
      StatusCallbackMethod: 'GET',
      Track: 'both_tracks',
    });
  });

  // Mock server tests are disabled
  test.skip('streamsJson: only required params', async () => {
    const responsePromise = client.texml.accounts.calls.streamsJson('call_sid', {
      account_sid: 'f5586561-8ff0-4291-a51b-c7dfe4139ff9',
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
  test.skip('streamsJson: required and optional params', async () => {
    const response = await client.texml.accounts.calls.streamsJson('call_sid', {
      account_sid: 'f5586561-8ff0-4291-a51b-c7dfe4139ff9',
      BidirectionalCodec: 'G722',
      BidirectionalMode: 'rtp',
      Name: 'My stream',
      StatusCallback: 'http://webhook.com/callback',
      StatusCallbackMethod: 'GET',
      Track: 'both_tracks',
      Url: 'wss://www.example.com/websocket',
    });
  });
});
