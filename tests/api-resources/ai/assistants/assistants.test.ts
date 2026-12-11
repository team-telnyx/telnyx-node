// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import Telnyx from 'telnyx';

const client = new Telnyx({
  apiKey: 'My API Key',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
});

describe('resource assistants', () => {
  // Mock server tests are disabled
  test.skip('list', async () => {
    const responsePromise = client.ai.assistants.list();
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('create: only required params', async () => {
    const responsePromise = client.ai.assistants.create({ instructions: 'instructions', name: 'name' });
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
    const response = await client.ai.assistants.create({
      instructions: 'instructions',
      name: 'name',
      a2a_agents: [
        {
          name: 'billing_agent',
          url: 'https://agents.example.com',
          async: true,
          headers: [
            { name: 'X-Api-Key', value: '{{#integration_secret}}my_agent_api_key{{/integration_secret}}' },
          ],
          messages: [
            {
              content: 'x',
              type: 'request_start',
              timing_ms: 100,
            },
          ],
          poll_interval_ms: 500,
          timeout_ms: 30000,
        },
      ],
      avatar_settings: {
        avatar_id: 'elena',
        model: 'foxtrot-1',
        provider: 'telnyx',
        background_color: '#1F1F1F',
        background_id: 'office',
      },
      conversation_flow: {
        nodes: [
          {
            id: 'n_intake',
            instructions: "Greet the caller and ask what they're calling about.",
            external_llm: {
              base_url: 'base_url',
              model: 'model',
              authentication_method: 'token',
              certificate_ref: 'certificate_ref',
              extra_headers: { foo: '>Q0]' },
              forward_metadata: true,
              llm_api_key_ref: 'llm_api_key_ref',
              token_retrieval_url: 'token_retrieval_url',
            },
            instructions_mode: 'replace',
            llm_api_key_ref: 'my-key-ref',
            model: 'moonshotai/Kimi-K2.6',
            name: 'Intake',
            position: { x: 120, y: 80 },
            shared_tool_ids: ['tool-faq-kb'],
            tools_mode: 'replace',
            transcription: {
              api_key_ref: 'api_key_ref',
              challenger: {
                model: 'deepgram/nova-3',
                language: 'en',
                rule: 'best_turn',
                settings: {
                  context: 'context',
                  eager_eot_threshold: 0.3,
                  enable_endpoint_detection: true,
                  end_of_turn_confidence_threshold: 0,
                  eot_threshold: 0.5,
                  eot_timeout_ms: 500,
                  interim_results: true,
                  keyterm: 'keyterm',
                  language_hints: ['string'],
                  max_endpoint_delay_ms: 500,
                  max_turn_silence: 100,
                  min_turn_silence: 100,
                  numerals: true,
                  prompt: 'prompt',
                  remove_disfluencies: true,
                  smart_format: true,
                },
              },
              fallback_models: [
                {
                  model: 'deepgram/nova-3',
                  language: 'en',
                  settings: {
                    context: 'context',
                    eager_eot_threshold: 0.3,
                    enable_endpoint_detection: true,
                    end_of_turn_confidence_threshold: 0,
                    eot_threshold: 0.5,
                    eot_timeout_ms: 500,
                    interim_results: true,
                    keyterm: 'Telnyx,VoIP,SIP',
                    language_hints: ['string'],
                    max_endpoint_delay_ms: 500,
                    max_turn_silence: 100,
                    min_turn_silence: 100,
                    numerals: true,
                    prompt: 'prompt',
                    remove_disfluencies: true,
                    smart_format: true,
                  },
                },
                {
                  model: 'soniox/stt-rt-v5',
                  language: 'en',
                  settings: {
                    context: 'Telnyx,VoIP,SIP',
                    eager_eot_threshold: 0.3,
                    enable_endpoint_detection: true,
                    end_of_turn_confidence_threshold: 0,
                    eot_threshold: 0.5,
                    eot_timeout_ms: 500,
                    interim_results: true,
                    keyterm: 'keyterm',
                    language_hints: ['string'],
                    max_endpoint_delay_ms: 500,
                    max_turn_silence: 100,
                    min_turn_silence: 100,
                    numerals: true,
                    prompt: 'prompt',
                    remove_disfluencies: true,
                    smart_format: true,
                  },
                },
              ],
              language: 'language',
              model: 'my-whisper-engine/large-v3',
              region: 'region',
              settings: {
                context: 'context',
                eager_eot_threshold: 0.3,
                enable_endpoint_detection: true,
                end_of_turn_confidence_threshold: 0,
                eot_threshold: 0.5,
                eot_timeout_ms: 500,
                interim_results: true,
                keyterm: 'keyterm',
                language_hints: ['string'],
                max_endpoint_delay_ms: 500,
                max_turn_silence: 100,
                min_turn_silence: 100,
                numerals: true,
                prompt: 'prompt',
                remove_disfluencies: true,
                smart_format: true,
              },
            },
            type: 'prompt',
            voice_settings: {
              voice: 'voice',
              api_key_ref: 'api_key_ref',
              background_audio: {
                type: 'predefined_media',
                value: 'silence',
                volume: 0.1,
              },
              expressive_mode: true,
              language: 'language',
              language_boost: 'auto',
              language_voices: [
                {
                  language: 'se',
                  voice: 'voice',
                  api_key_ref: 'api_key_ref',
                  expressive_mode: true,
                  language_boost: 'auto',
                  region: 'global',
                  repetition_penalty: 1,
                  similarity_boost: 0,
                  style: 0,
                  temperature: 0,
                  top_p: 1,
                  use_speaker_boost: true,
                  voice_speed: 1,
                },
              ],
              similarity_boost: 0,
              style: 0,
              temperature: 0,
              tool_call_audio: {
                type: 'predefined_media',
                value: 'typing',
                volume: 0.5,
              },
              use_speaker_boost: true,
              voice_speed: 0,
            },
          },
          {
            id: 'n_billing',
            instructions:
              "Focus on billing questions. Look up the caller's latest invoice with the billing tool before answering.",
            external_llm: {
              base_url: 'base_url',
              model: 'model',
              authentication_method: 'token',
              certificate_ref: 'certificate_ref',
              extra_headers: { foo: '>Q0]' },
              forward_metadata: true,
              llm_api_key_ref: 'llm_api_key_ref',
              token_retrieval_url: 'token_retrieval_url',
            },
            instructions_mode: 'append',
            llm_api_key_ref: 'my-key-ref',
            model: 'moonshotai/Kimi-K2.6',
            name: 'Billing',
            position: { x: 420, y: 80 },
            shared_tool_ids: ['tool-billing-lookup'],
            tools_mode: 'append',
            transcription: {
              api_key_ref: 'api_key_ref',
              challenger: {
                model: 'deepgram/nova-3',
                language: 'en',
                rule: 'best_turn',
                settings: {
                  context: 'context',
                  eager_eot_threshold: 0.3,
                  enable_endpoint_detection: true,
                  end_of_turn_confidence_threshold: 0,
                  eot_threshold: 0.5,
                  eot_timeout_ms: 500,
                  interim_results: true,
                  keyterm: 'keyterm',
                  language_hints: ['string'],
                  max_endpoint_delay_ms: 500,
                  max_turn_silence: 100,
                  min_turn_silence: 100,
                  numerals: true,
                  prompt: 'prompt',
                  remove_disfluencies: true,
                  smart_format: true,
                },
              },
              fallback_models: [
                {
                  model: 'deepgram/nova-3',
                  language: 'en',
                  settings: {
                    context: 'context',
                    eager_eot_threshold: 0.3,
                    enable_endpoint_detection: true,
                    end_of_turn_confidence_threshold: 0,
                    eot_threshold: 0.5,
                    eot_timeout_ms: 500,
                    interim_results: true,
                    keyterm: 'Telnyx,VoIP,SIP',
                    language_hints: ['string'],
                    max_endpoint_delay_ms: 500,
                    max_turn_silence: 100,
                    min_turn_silence: 100,
                    numerals: true,
                    prompt: 'prompt',
                    remove_disfluencies: true,
                    smart_format: true,
                  },
                },
                {
                  model: 'soniox/stt-rt-v5',
                  language: 'en',
                  settings: {
                    context: 'Telnyx,VoIP,SIP',
                    eager_eot_threshold: 0.3,
                    enable_endpoint_detection: true,
                    end_of_turn_confidence_threshold: 0,
                    eot_threshold: 0.5,
                    eot_timeout_ms: 500,
                    interim_results: true,
                    keyterm: 'keyterm',
                    language_hints: ['string'],
                    max_endpoint_delay_ms: 500,
                    max_turn_silence: 100,
                    min_turn_silence: 100,
                    numerals: true,
                    prompt: 'prompt',
                    remove_disfluencies: true,
                    smart_format: true,
                  },
                },
              ],
              language: 'language',
              model: 'my-whisper-engine/large-v3',
              region: 'region',
              settings: {
                context: 'context',
                eager_eot_threshold: 0.3,
                enable_endpoint_detection: true,
                end_of_turn_confidence_threshold: 0,
                eot_threshold: 0.5,
                eot_timeout_ms: 500,
                interim_results: true,
                keyterm: 'keyterm',
                language_hints: ['string'],
                max_endpoint_delay_ms: 500,
                max_turn_silence: 100,
                min_turn_silence: 100,
                numerals: true,
                prompt: 'prompt',
                remove_disfluencies: true,
                smart_format: true,
              },
            },
            type: 'prompt',
            voice_settings: {
              voice: 'voice',
              api_key_ref: 'api_key_ref',
              background_audio: {
                type: 'predefined_media',
                value: 'silence',
                volume: 0.1,
              },
              expressive_mode: true,
              language: 'language',
              language_boost: 'auto',
              language_voices: [
                {
                  language: 'se',
                  voice: 'voice',
                  api_key_ref: 'api_key_ref',
                  expressive_mode: true,
                  language_boost: 'auto',
                  region: 'global',
                  repetition_penalty: 1,
                  similarity_boost: 0,
                  style: 0,
                  temperature: 0,
                  top_p: 1,
                  use_speaker_boost: true,
                  voice_speed: 1,
                },
              ],
              similarity_boost: 0,
              style: 0,
              temperature: 0,
              tool_call_audio: {
                type: 'predefined_media',
                value: 'typing',
                volume: 0.5,
              },
              use_speaker_boost: true,
              voice_speed: 0,
            },
          },
        ],
        start_node_id: 'n_intake',
        edges: [
          {
            id: 'e_intake_to_billing',
            condition: { prompt: 'The caller is asking about a bill or charge.', type: 'llm' },
            start_node_id: 'n_intake',
            target: { node_id: 'n_billing', type: 'node' },
          },
          {
            id: 'e_intake_to_escalation_assistant',
            condition: { prompt: 'The caller has explicitly asked for a human.', type: 'llm' },
            start_node_id: 'n_intake',
            target: {
              assistant_id: 'assistant-human-handoff',
              type: 'assistant',
              position: { x: 600, y: 80 },
              voice_mode: 'distinct',
            },
          },
        ],
      },
      delegation_settings: {
        enabled: true,
        external_llm: {
          base_url: 'base_url',
          model: 'model',
          authentication_method: 'token',
          certificate_ref: 'certificate_ref',
          extra_headers: { foo: '>Q0]' },
          forward_metadata: true,
          llm_api_key_ref: 'llm_api_key_ref',
          token_retrieval_url: 'token_retrieval_url',
        },
        instructions: 'instructions',
        llm_api_key_ref: 'llm_api_key_ref',
        mode: 'telnyx',
        model: 'model',
        speak_results: true,
      },
      description: 'description',
      dynamic_variables: { foo: 'bar' },
      dynamic_variables_webhook_timeout_ms: 1,
      dynamic_variables_webhook_url: 'dynamic_variables_webhook_url',
      enabled_features: ['telephony'],
      external_llm: {
        base_url: 'base_url',
        model: 'model',
        authentication_method: 'token',
        certificate_ref: 'certificate_ref',
        extra_headers: { foo: '>Q0]' },
        forward_metadata: true,
        llm_api_key_ref: 'llm_api_key_ref',
        token_retrieval_url: 'token_retrieval_url',
      },
      fallback_config: {
        external_llm: {
          base_url: 'base_url',
          model: 'model',
          authentication_method: 'token',
          certificate_ref: 'certificate_ref',
          extra_headers: { foo: '>Q0]' },
          forward_metadata: true,
          llm_api_key_ref: 'llm_api_key_ref',
          token_retrieval_url: 'token_retrieval_url',
        },
        llm_api_key_ref: 'llm_api_key_ref',
        model: 'model',
      },
      greeting: 'greeting',
      insight_settings: { insight_group_id: 'insight_group_id', model: 'zai-org/GLM-5.3-Flash' },
      integrations: [{ integration_id: 'integration_id', allowed_list: ['string'] }],
      interruption_settings: {
        disable_greeting_interruption: true,
        enable: true,
        interrupt_prediction_threshold: 0,
        start_speaking_plan: {
          transcription_endpointing_plan: {
            on_no_punctuation_seconds: 0,
            on_number_seconds: 0,
            on_punctuation_seconds: 0,
          },
          wait_seconds: 0,
        },
      },
      llm_api_key_ref: 'llm_api_key_ref',
      mcp_servers: [{ id: 'id', allowed_tools: ['string'] }],
      messaging_settings: {
        conversation_inactivity_minutes: 1,
        default_messaging_profile_id: 'default_messaging_profile_id',
        delivery_status_webhook_url: 'delivery_status_webhook_url',
      },
      model: 'model',
      observability_settings: {
        host: 'host',
        prompt_label: 'prompt_label',
        prompt_name: 'prompt_name',
        prompt_sync: 'enabled',
        prompt_version: 1,
        public_key_ref: 'public_key_ref',
        secret_key_ref: 'secret_key_ref',
        status: 'enabled',
      },
      post_conversation_settings: { enabled: true },
      privacy_settings: {
        data_retention: true,
        in_transit_data_locality: true,
        pii_redaction: 'disabled',
      },
      tags: ['string'],
      telephony_settings: {
        conversation_ended_full_history: true,
        default_texml_app_id: 'default_texml_app_id',
        disable_dtmf: true,
        fallback_destination: 'fallback_destination',
        greeting_delay_ms: 0,
        noise_suppression: 'aicoustics',
        noise_suppression_config: {
          attenuation_limit: 0,
          enhancement_level: 0,
          family: 'quail',
          mode: 'advanced',
          size: 'vf',
        },
        recording_settings: {
          channels: 'single',
          enabled: true,
          format: 'wav',
          redaction: ['pci', 'pii'],
          stop_on_conversation_end: true,
        },
        send_conversation_message_events: true,
        send_message_history_updates: true,
        supports_unauthenticated_web_calls: true,
        time_limit_secs: 30,
        user_idle_reply_secs: 0,
        user_idle_timeout_secs: 10,
        voicemail_detection: {
          on_voicemail_detected: {
            action: 'stop_assistant',
            voicemail_message: {
              message: 'message',
              prompt: 'prompt',
              type: 'prompt',
            },
          },
        },
      },
      tool_ids: ['string'],
      tools: [
        {
          function: {
            name: 'name',
            description: 'description',
            parameters: { foo: 'bar' },
          },
          type: 'function',
        },
      ],
      transcription: {
        api_key_ref: 'api_key_ref',
        challenger: {
          model: 'deepgram/nova-3',
          language: 'en',
          rule: 'best_turn',
          settings: {
            context: 'context',
            eager_eot_threshold: 0.3,
            enable_endpoint_detection: true,
            end_of_turn_confidence_threshold: 0,
            eot_threshold: 0.5,
            eot_timeout_ms: 500,
            interim_results: true,
            keyterm: 'keyterm',
            language_hints: ['string'],
            max_endpoint_delay_ms: 500,
            max_turn_silence: 100,
            min_turn_silence: 100,
            numerals: true,
            prompt: 'prompt',
            remove_disfluencies: true,
            smart_format: true,
          },
        },
        fallback_models: [
          {
            model: 'deepgram/nova-3',
            language: 'en',
            settings: {
              context: 'context',
              eager_eot_threshold: 0.3,
              enable_endpoint_detection: true,
              end_of_turn_confidence_threshold: 0,
              eot_threshold: 0.5,
              eot_timeout_ms: 500,
              interim_results: true,
              keyterm: 'Telnyx,VoIP,SIP',
              language_hints: ['string'],
              max_endpoint_delay_ms: 500,
              max_turn_silence: 100,
              min_turn_silence: 100,
              numerals: true,
              prompt: 'prompt',
              remove_disfluencies: true,
              smart_format: true,
            },
          },
          {
            model: 'soniox/stt-rt-v5',
            language: 'en',
            settings: {
              context: 'Telnyx,VoIP,SIP',
              eager_eot_threshold: 0.3,
              enable_endpoint_detection: true,
              end_of_turn_confidence_threshold: 0,
              eot_threshold: 0.5,
              eot_timeout_ms: 500,
              interim_results: true,
              keyterm: 'keyterm',
              language_hints: ['string'],
              max_endpoint_delay_ms: 500,
              max_turn_silence: 100,
              min_turn_silence: 100,
              numerals: true,
              prompt: 'prompt',
              remove_disfluencies: true,
              smart_format: true,
            },
          },
        ],
        language: 'language',
        model: 'my-whisper-engine/large-v3',
        region: 'region',
        settings: {
          context: 'context',
          eager_eot_threshold: 0.3,
          enable_endpoint_detection: true,
          end_of_turn_confidence_threshold: 0,
          eot_threshold: 0.5,
          eot_timeout_ms: 500,
          interim_results: true,
          keyterm: 'keyterm',
          language_hints: ['string'],
          max_endpoint_delay_ms: 500,
          max_turn_silence: 100,
          min_turn_silence: 100,
          numerals: true,
          prompt: 'prompt',
          remove_disfluencies: true,
          smart_format: true,
        },
      },
      voice_settings: {
        voice: 'voice',
        api_key_ref: 'api_key_ref',
        background_audio: {
          type: 'predefined_media',
          value: 'silence',
          volume: 0.1,
        },
        expressive_mode: true,
        language: 'language',
        language_boost: 'auto',
        language_voices: [
          {
            language: 'se',
            voice: 'voice',
            api_key_ref: 'api_key_ref',
            expressive_mode: true,
            language_boost: 'auto',
            region: 'global',
            repetition_penalty: 1,
            similarity_boost: 0,
            style: 0,
            temperature: 0,
            top_p: 1,
            use_speaker_boost: true,
            voice_speed: 1,
          },
        ],
        similarity_boost: 0,
        style: 0,
        temperature: 0,
        tool_call_audio: {
          type: 'predefined_media',
          value: 'typing',
          volume: 0.5,
        },
        use_speaker_boost: true,
        voice_speed: 0,
      },
      websocket_settings: {
        auth_ref: 'auth_ref',
        enabled: true,
        url: 'url',
      },
      widget_settings: {
        agent_thinking_text: 'agent_thinking_text',
        audio_visualizer_config: { color: 'verdant', preset: 'preset' },
        default_state: 'expanded',
        give_feedback_url: 'give_feedback_url',
        logo_icon_url: 'logo_icon_url',
        position: 'fixed',
        report_issue_url: 'report_issue_url',
        speak_to_interrupt_text: 'speak_to_interrupt_text',
        start_call_text: 'start_call_text',
        theme: 'light',
        view_history_url: 'view_history_url',
      },
      'Idempotency-Key': '8e03978e-40d5-43e8-bc93-6894a57f9326',
    });
  });

  // Mock server tests are disabled
  test.skip('imports: only required params', async () => {
    const responsePromise = client.ai.assistants.imports({ api_key_ref: 'string', provider: 'elevenlabs' });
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
    const response = await client.ai.assistants.imports({
      api_key_ref: 'string',
      provider: 'elevenlabs',
      import_ids: ['string'],
      'Idempotency-Key': '8e03978e-40d5-43e8-bc93-6894a57f9326',
    });
  });

  // Mock server tests are disabled
  test.skip('delete', async () => {
    const responsePromise = client.ai.assistants.delete('assistant_id');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('delete: request options and params are passed correctly', async () => {
    // ensure the request options are being passed correctly by passing an invalid HTTP method in order to cause an error
    await expect(
      client.ai.assistants.delete(
        'assistant_id',
        { hard_delete: true },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(Telnyx.NotFoundError);
  });

  // Mock server tests are disabled
  test.skip('retrieve', async () => {
    const responsePromise = client.ai.assistants.retrieve('assistant_id');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('retrieve: request options and params are passed correctly', async () => {
    // ensure the request options are being passed correctly by passing an invalid HTTP method in order to cause an error
    await expect(
      client.ai.assistants.retrieve(
        'assistant_id',
        {
          call_control_id: 'call_control_id',
          fetch_dynamic_variables_from_webhook: true,
          from: 'from',
          to: 'to',
        },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(Telnyx.NotFoundError);
  });

  // Mock server tests are disabled
  test.skip('update', async () => {
    const responsePromise = client.ai.assistants.update('assistant_id', {});
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('chat: only required params', async () => {
    const responsePromise = client.ai.assistants.chat('assistant_id', {
      content: 'Tell me a joke about cats',
      conversation_id: '42b20469-1215-4a9a-8964-c36f66b406f4',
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
  test.skip('chat: required and optional params', async () => {
    const response = await client.ai.assistants.chat('assistant_id', {
      content: 'Tell me a joke about cats',
      conversation_id: '42b20469-1215-4a9a-8964-c36f66b406f4',
      name: 'Charlie',
      stream: true,
    });
  });

  // Mock server tests are disabled
  test.skip('clone', async () => {
    const responsePromise = client.ai.assistants.clone('assistant_id');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('clone: request options and params are passed correctly', async () => {
    // ensure the request options are being passed correctly by passing an invalid HTTP method in order to cause an error
    await expect(
      client.ai.assistants.clone(
        'assistant_id',
        { 'Idempotency-Key': '8e03978e-40d5-43e8-bc93-6894a57f9326' },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(Telnyx.NotFoundError);
  });

  // Mock server tests are disabled
  test.skip('getTexml', async () => {
    const responsePromise = client.ai.assistants.getTexml('assistant_id');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('sendSMS: only required params', async () => {
    const responsePromise = client.ai.assistants.sendSMS('assistant_id', { from: 'From', to: 'To' });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('sendSMS: required and optional params', async () => {
    const response = await client.ai.assistants.sendSMS('assistant_id', {
      from: 'From',
      to: 'To',
      conversation_metadata: { foo: 'string' },
      should_create_conversation: false,
      text: 'Text',
      'Idempotency-Key': '8e03978e-40d5-43e8-bc93-6894a57f9326',
    });
  });

  // Mock server tests are disabled
  test.skip('whatsapp: only required params', async () => {
    const responsePromise = client.ai.assistants.whatsapp('assistant_id', {
      content: 'Send the login verification code 482913 to the customer.',
      from: '+13125550001',
      to: '+13125550002',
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
  test.skip('whatsapp: required and optional params', async () => {
    const response = await client.ai.assistants.whatsapp('assistant_id', {
      content: 'Send the login verification code 482913 to the customer.',
      from: '+13125550001',
      to: '+13125550002',
      conversation_metadata: { order_id: 'A1' },
      'Idempotency-Key': '8e03978e-40d5-43e8-bc93-6894a57f9326',
    });
  });

  // Mock server tests are disabled
  test.skip('restore', async () => {
    const responsePromise = client.ai.assistants.restore('assistant_id');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });
});
