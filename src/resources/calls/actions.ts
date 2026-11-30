// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as ActionsAPI from './actions';
import * as Shared from '../shared';
import * as CallsAPI from './calls';
import * as AssistantsAPI from '../ai/assistants/assistants';
import { APIPromise } from '../../core/api-promise';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

/**
 * Call Control command operations
 */
export class Actions extends APIResource {
  /**
   * Start an AI assistant on the call.
   *
   * **Expected Webhooks:**
   *
   * - [`call.conversation.created`](/api-reference/callbacks/call-conversation-created)
   *   includes `conversation_id` during startup
   * - `call.conversation.ended`
   * - `call.conversation_insights.generated`
   *
   * @example
   * ```ts
   * const response =
   *   await client.calls.actions.startAIAssistant(
   *     'call_control_id',
   *   );
   * ```
   */
  startAIAssistant(
    callControlID: string,
    body: ActionStartAIAssistantParams,
    options?: RequestOptions,
  ): APIPromise<ActionStartAIAssistantResponse> {
    return this._client.post(path`/calls/${callControlID}/actions/ai_assistant_start`, { body, ...options });
  }

  /**
   * Stops the AI assistant currently engaged on the call. The call remains active
   * and can continue with other call control commands.
   *
   * @example
   * ```ts
   * const response = await client.calls.actions.stopAIAssistant(
   *   'call_control_id',
   * );
   * ```
   */
  stopAIAssistant(
    callControlID: string,
    body: ActionStopAIAssistantParams,
    options?: RequestOptions,
  ): APIPromise<ActionStopAIAssistantResponse> {
    return this._client.post(path`/calls/${callControlID}/actions/ai_assistant_stop`, { body, ...options });
  }

  /**
   * Answer an incoming call. You must issue this command before executing subsequent
   * commands on an incoming call.
   *
   * To answer with an AI assistant, include `assistant.id` and any per-call
   * overrides in the `assistant` object. Telnyx attempts to warm up the assistant
   * before answering the call, then starts the assistant automatically when the call
   * is answered. Do not also send `ai_assistant_start` for this flow. The HTTP
   * success response can arrive before the call is answered; use the `call.answered`
   * webhook to track the answer. If warm-up fails, Telnyx falls back to starting the
   * assistant after answering.
   *
   * When `assistant.id` is supplied, obtain the conversation ID from
   * `data.payload.conversation_id` in the
   * [call.conversation.created](/api-reference/callbacks/call-conversation-created)
   * webhook and correlate it using `data.payload.call_control_id`. The `answer` HTTP
   * response does not include `conversation_id`. The created event is emitted during
   * assistant startup and does not indicate that the assistant is ready to speak.
   *
   * Set the assistant voice with `assistant.voice_settings.voice` and speech-to-text
   * settings with `assistant.transcription`. You can reuse one stored assistant with
   * different per-call settings. Warm-up prepares assistant configuration and
   * dependencies; it does not wait for the greeting audio to be ready or guarantee
   * zero silence after answer. A plain `answer` followed by `ai_assistant_start`
   * performs assistant startup after the call has already been answered.
   *
   * **Expected Webhooks:**
   *
   * - `call.answered`
   * - `call.conversation.created` when the requested assistant conversation is
   *   created
   * - `call.hold` and `call.unhold` if the call is held/unheld
   * - `call.deepfake_detection.result` if `deepfake_detection` was enabled
   * - `call.deepfake_detection.error` if `deepfake_detection` was enabled and an
   *   error occurred
   * - `streaming.started`, `streaming.stopped` or `streaming.failed` if `stream_url`
   *   was set
   *
   * When the `record` parameter is set to `record-from-answer`, the response will
   * include a `recording_id` field.
   *
   * @example
   * ```ts
   * const response = await client.calls.actions.answer(
   *   'call_control_id',
   * );
   * ```
   */
  answer(
    callControlID: string,
    body: ActionAnswerParams,
    options?: RequestOptions,
  ): APIPromise<ActionAnswerResponse> {
    return this._client.post(path`/calls/${callControlID}/actions/answer`, { body, ...options });
  }

  /**
   * Bridge two call control calls.
   *
   * **Expected Webhooks:**
   *
   * - `call.bridged` for Leg A
   * - `call.bridged` for Leg B
   *
   * @example
   * ```ts
   * const response = await client.calls.actions.bridge(
   *   'call_control_id',
   *   {
   *     call_control_id_to_bridge_with:
   *       'v3:MdI91X4lWFEs7IgbBEOT9M4AigoY08M0WWZFISt1Yw2axZ_IiE4pqg',
   *   },
   * );
   * ```
   */
  bridge(
    callControlIDToBridge: string,
    params: ActionBridgeParams,
    options?: RequestOptions,
  ): APIPromise<ActionBridgeResponse> {
    const { call_control_id_to_bridge_with, ...body } = params;
    return this._client.post(path`/calls/${callControlIDToBridge}/actions/bridge`, {
      body: { call_control_id: call_control_id_to_bridge_with, ...body },
      ...options,
    });
  }

  /**
   * Updates the client state associated with the call. Client state is an opaque
   * value echoed back in subsequent webhooks for the call, letting you correlate
   * events with your application's state.
   *
   * @example
   * ```ts
   * const response =
   *   await client.calls.actions.updateClientState(
   *     'call_control_id',
   *     { client_state: 'aGF2ZSBhIG5pY2UgZGF5ID1d' },
   *   );
   * ```
   */
  updateClientState(
    callControlID: string,
    body: ActionUpdateClientStateParams,
    options?: RequestOptions,
  ): APIPromise<ActionUpdateClientStateResponse> {
    return this._client.put(path`/calls/${callControlID}/actions/client_state_update`, { body, ...options });
  }

  /**
   * Places the call into a queue, where it waits until it is removed or bridged to
   * another leg. Queue behavior is configured through the request body.
   *
   * @example
   * ```ts
   * const response = await client.calls.actions.enqueue(
   *   'call_control_id',
   *   { queue_name: 'support' },
   * );
   * ```
   */
  enqueue(
    callControlID: string,
    body: ActionEnqueueParams,
    options?: RequestOptions,
  ): APIPromise<ActionEnqueueResponse> {
    return this._client.post(path`/calls/${callControlID}/actions/enqueue`, { body, ...options });
  }

  /**
   * Call forking allows you to stream the media from a call to a specific target in
   * realtime. This stream can be used to enable realtime audio analysis to support a
   * variety of use cases, including fraud detection, or the creation of AI-generated
   * audio responses. Requests must specify either the `target` attribute or the `rx`
   * and `tx` attributes.
   *
   * **Expected Webhooks:**
   *
   * - `call.fork.started`
   * - `call.fork.stopped`
   *
   * @example
   * ```ts
   * const response = await client.calls.actions.startForking(
   *   'call_control_id',
   * );
   * ```
   */
  startForking(
    callControlID: string,
    body: ActionStartForkingParams,
    options?: RequestOptions,
  ): APIPromise<ActionStartForkingResponse> {
    return this._client.post(path`/calls/${callControlID}/actions/fork_start`, { body, ...options });
  }

  /**
   * Stop forking a call.
   *
   * **Expected Webhooks:**
   *
   * - `call.fork.stopped`
   *
   * @example
   * ```ts
   * const response = await client.calls.actions.stopForking(
   *   'call_control_id',
   * );
   * ```
   */
  stopForking(
    callControlID: string,
    body: ActionStopForkingParams,
    options?: RequestOptions,
  ): APIPromise<ActionStopForkingResponse> {
    return this._client.post(path`/calls/${callControlID}/actions/fork_stop`, { body, ...options });
  }

  /**
   * Gather DTMF signals to build interactive menus.
   *
   * You can pass a list of valid digits. The `Answer` command must be issued before
   * the `gather` command.
   *
   * **Expected Webhooks:**
   *
   * - `call.dtmf.received` (you may receive many of these webhooks)
   * - `call.gather.ended`
   *
   * @example
   * ```ts
   * const response = await client.calls.actions.gather(
   *   'call_control_id',
   * );
   * ```
   */
  gather(
    callControlID: string,
    body: ActionGatherParams,
    options?: RequestOptions,
  ): APIPromise<ActionGatherResponse> {
    return this._client.post(path`/calls/${callControlID}/actions/gather`, { body, ...options });
  }

  /**
   * Stop current gather.
   *
   * **Expected Webhooks:**
   *
   * - `call.gather.ended`
   *
   * @example
   * ```ts
   * const response = await client.calls.actions.stopGather(
   *   'call_control_id',
   * );
   * ```
   */
  stopGather(
    callControlID: string,
    body: ActionStopGatherParams,
    options?: RequestOptions,
  ): APIPromise<ActionStopGatherResponse> {
    return this._client.post(path`/calls/${callControlID}/actions/gather_stop`, { body, ...options });
  }

  /**
   * Gather parameters defined in the request payload using a voice assistant.
   *
   * You can pass parameters described as a JSON Schema object and the voice
   * assistant will attempt to gather these informations.
   *
   * **Expected Webhooks:**
   *
   * - [`call.conversation.created`](/api-reference/callbacks/call-conversation-created)
   *   includes `conversation_id` during startup
   * - `call.ai_gather.ended`
   * - `call.conversation.ended`
   * - `call.ai_gather.partial_results` (if `send_partial_results` is set to `true`)
   * - `call.ai_gather.message_history_updated` (if `send_message_history_updates` is
   *   set to `true`)
   *
   * @example
   * ```ts
   * const response = await client.calls.actions.gatherUsingAI(
   *   'call_control_id',
   *   {
   *     parameters: {
   *       properties: 'bar',
   *       required: 'bar',
   *       type: 'bar',
   *     },
   *   },
   * );
   * ```
   */
  gatherUsingAI(
    callControlID: string,
    body: ActionGatherUsingAIParams,
    options?: RequestOptions,
  ): APIPromise<ActionGatherUsingAIResponse> {
    return this._client.post(path`/calls/${callControlID}/actions/gather_using_ai`, { body, ...options });
  }

  /**
   * Play an audio file on the call until the required DTMF signals are gathered to
   * build interactive menus.
   *
   * You can pass a list of valid digits along with an 'invalid_audio_url', which
   * will be played back at the beginning of each prompt. Playback will be
   * interrupted when a DTMF signal is received. The
   * `Answer command must be issued before the `gather_using_audio` command.
   *
   * **Expected Webhooks:**
   *
   * - `call.playback.started`
   * - `call.playback.ended`
   * - `call.dtmf.received` (you may receive many of these webhooks)
   * - `call.gather.ended`
   *
   * @example
   * ```ts
   * const response =
   *   await client.calls.actions.gatherUsingAudio(
   *     'call_control_id',
   *   );
   * ```
   */
  gatherUsingAudio(
    callControlID: string,
    body: ActionGatherUsingAudioParams,
    options?: RequestOptions,
  ): APIPromise<ActionGatherUsingAudioResponse> {
    return this._client.post(path`/calls/${callControlID}/actions/gather_using_audio`, { body, ...options });
  }

  /**
   * Convert text to speech and play it on the call until the required DTMF signals
   * are gathered to build interactive menus.
   *
   * You can pass a list of valid digits along with an 'invalid_payload', which will
   * be played back at the beginning of each prompt. Speech will be interrupted when
   * a DTMF signal is received. The `Answer` command must be issued before the
   * `gather_using_speak` command.
   *
   * **Expected Webhooks:**
   *
   * - `call.dtmf.received` (you may receive many of these webhooks)
   * - `call.gather.ended`
   *
   * @example
   * ```ts
   * const response =
   *   await client.calls.actions.gatherUsingSpeak(
   *     'call_control_id',
   *     { payload: 'say this on call', voice: 'male' },
   *   );
   * ```
   */
  gatherUsingSpeak(
    callControlID: string,
    body: ActionGatherUsingSpeakParams,
    options?: RequestOptions,
  ): APIPromise<ActionGatherUsingSpeakResponse> {
    return this._client.post(path`/calls/${callControlID}/actions/gather_using_speak`, { body, ...options });
  }

  /**
   * Hang up the call.
   *
   * **Expected Webhooks:**
   *
   * - `call.hangup`
   * - `call.recording.saved`
   *
   * @example
   * ```ts
   * const response = await client.calls.actions.hangup(
   *   'call_control_id',
   * );
   * ```
   */
  hangup(
    callControlID: string,
    body: ActionHangupParams,
    options?: RequestOptions,
  ): APIPromise<ActionHangupResponse> {
    return this._client.post(path`/calls/${callControlID}/actions/hangup`, { body, ...options });
  }

  /**
   * Removes the call from the queue it is currently waiting in. The call remains
   * active and can be directed with further call commands.
   *
   * @example
   * ```ts
   * const response = await client.calls.actions.leaveQueue(
   *   'call_control_id',
   * );
   * ```
   */
  leaveQueue(
    callControlID: string,
    body: ActionLeaveQueueParams,
    options?: RequestOptions,
  ): APIPromise<ActionLeaveQueueResponse> {
    return this._client.post(path`/calls/${callControlID}/actions/leave_queue`, { body, ...options });
  }

  /**
   * Play an audio file on the call. If multiple play audio commands are issued
   * consecutively, the audio files will be placed in a queue awaiting playback.
   *
   * _Notes:_
   *
   * - When `overlay` is enabled, `target_legs` is limited to `self`.
   * - A customer cannot Play Audio with `overlay=true` unless there is a Play Audio
   *   with `overlay=false` actively playing.
   *
   * **Expected Webhooks:**
   *
   * - `call.playback.started`
   * - `call.playback.ended`
   *
   * @example
   * ```ts
   * const response = await client.calls.actions.startPlayback(
   *   'call_control_id',
   * );
   * ```
   */
  startPlayback(
    callControlID: string,
    body: ActionStartPlaybackParams,
    options?: RequestOptions,
  ): APIPromise<ActionStartPlaybackResponse> {
    return this._client.post(path`/calls/${callControlID}/actions/playback_start`, { body, ...options });
  }

  /**
   * Stop audio being played on the call.
   *
   * **Expected Webhooks:**
   *
   * - `call.playback.ended` or `call.speak.ended`
   *
   * @example
   * ```ts
   * const response = await client.calls.actions.stopPlayback(
   *   'call_control_id',
   * );
   * ```
   */
  stopPlayback(
    callControlID: string,
    body: ActionStopPlaybackParams,
    options?: RequestOptions,
  ): APIPromise<ActionStopPlaybackResponse> {
    return this._client.post(path`/calls/${callControlID}/actions/playback_stop`, { body, ...options });
  }

  /**
   * Pause recording the call. Recording can be resumed via Resume recording command.
   *
   * **Expected Webhooks:**
   *
   * There are no webhooks associated with this command.
   *
   * @example
   * ```ts
   * const response = await client.calls.actions.pauseRecording(
   *   'call_control_id',
   * );
   * ```
   */
  pauseRecording(
    callControlID: string,
    body: ActionPauseRecordingParams,
    options?: RequestOptions,
  ): APIPromise<ActionPauseRecordingResponse> {
    return this._client.post(path`/calls/${callControlID}/actions/record_pause`, { body, ...options });
  }

  /**
   * Resume recording the call.
   *
   * **Expected Webhooks:**
   *
   * There are no webhooks associated with this command.
   *
   * @example
   * ```ts
   * const response = await client.calls.actions.resumeRecording(
   *   'call_control_id',
   * );
   * ```
   */
  resumeRecording(
    callControlID: string,
    body: ActionResumeRecordingParams,
    options?: RequestOptions,
  ): APIPromise<ActionResumeRecordingResponse> {
    return this._client.post(path`/calls/${callControlID}/actions/record_resume`, { body, ...options });
  }

  /**
   * Start recording the call. Recording will stop on call hang-up, or can be
   * initiated via the Stop Recording command.
   *
   * **Expected Webhooks:**
   *
   * - `call.recording.saved`
   * - `call.recording.transcription.saved`
   * - `call.recording.error`
   *
   * @example
   * ```ts
   * const response = await client.calls.actions.startRecording(
   *   'call_control_id',
   *   { channels: 'single', format: 'wav' },
   * );
   * ```
   */
  startRecording(
    callControlID: string,
    body: ActionStartRecordingParams,
    options?: RequestOptions,
  ): APIPromise<ActionStartRecordingResponse> {
    return this._client.post(path`/calls/${callControlID}/actions/record_start`, { body, ...options });
  }

  /**
   * Stop recording the call.
   *
   * **Expected Webhooks:**
   *
   * - `call.recording.saved`
   *
   * @example
   * ```ts
   * const response = await client.calls.actions.stopRecording(
   *   'call_control_id',
   * );
   * ```
   */
  stopRecording(
    callControlID: string,
    body: ActionStopRecordingParams,
    options?: RequestOptions,
  ): APIPromise<ActionStopRecordingResponse> {
    return this._client.post(path`/calls/${callControlID}/actions/record_stop`, { body, ...options });
  }

  /**
   * Initiate a SIP Refer on a Call Control call. You can initiate a SIP Refer at any
   * point in the duration of a call.
   *
   * **Expected Webhooks:**
   *
   * - `call.refer.started`
   * - `call.refer.completed`
   * - `call.refer.failed`
   *
   * @example
   * ```ts
   * const response = await client.calls.actions.refer(
   *   'call_control_id',
   *   {
   *     sip_address: 'sip:username@sip.non-telnyx-address.com',
   *   },
   * );
   * ```
   */
  refer(
    callControlID: string,
    body: ActionReferParams,
    options?: RequestOptions,
  ): APIPromise<ActionReferResponse> {
    return this._client.post(path`/calls/${callControlID}/actions/refer`, { body, ...options });
  }

  /**
   * Reject an incoming call.
   *
   * **Expected Webhooks:**
   *
   * - `call.hangup`
   *
   * @example
   * ```ts
   * const response = await client.calls.actions.reject(
   *   'call_control_id',
   *   { cause: 'USER_BUSY' },
   * );
   * ```
   */
  reject(
    callControlID: string,
    body: ActionRejectParams,
    options?: RequestOptions,
  ): APIPromise<ActionRejectResponse> {
    return this._client.post(path`/calls/${callControlID}/actions/reject`, { body, ...options });
  }

  /**
   * Sends DTMF tones from this leg. DTMF tones will be heard by the other end of the
   * call.
   *
   * **Expected Webhooks:**
   *
   * There are no webhooks associated with this command.
   *
   * @example
   * ```ts
   * const response = await client.calls.actions.sendDtmf(
   *   'call_control_id',
   *   { digits: '1www2WABCDw9' },
   * );
   * ```
   */
  sendDtmf(
    callControlID: string,
    body: ActionSendDtmfParams,
    options?: RequestOptions,
  ): APIPromise<ActionSendDtmfResponse> {
    return this._client.post(path`/calls/${callControlID}/actions/send_dtmf`, { body, ...options });
  }

  /**
   * Sends SIP info from this leg.
   *
   * **Expected Webhooks:**
   *
   * - `call.sip_info.received` (to be received on the target call leg)
   *
   * @example
   * ```ts
   * const response = await client.calls.actions.sendSipInfo(
   *   'call_control_id',
   *   {
   *     body: '{"key": "value", "numValue": 100}',
   *     content_type: 'application/json',
   *   },
   * );
   * ```
   */
  sendSipInfo(
    callControlID: string,
    body: ActionSendSipInfoParams,
    options?: RequestOptions,
  ): APIPromise<ActionSendSipInfoResponse> {
    return this._client.post(path`/calls/${callControlID}/actions/send_sip_info`, { body, ...options });
  }

  /**
   * Start siprec session to configured in SIPREC connector SRS.
   *
   * **Expected Webhooks:**
   *
   * - `siprec.started`
   * - `siprec.stopped`
   * - `siprec.failed`
   *
   * @example
   * ```ts
   * const response = await client.calls.actions.startSiprec(
   *   'call_control_id',
   * );
   * ```
   */
  startSiprec(
    callControlID: string,
    body: ActionStartSiprecParams,
    options?: RequestOptions,
  ): APIPromise<ActionStartSiprecResponse> {
    return this._client.post(path`/calls/${callControlID}/actions/siprec_start`, { body, ...options });
  }

  /**
   * Stop SIPREC session.
   *
   * **Expected Webhooks:**
   *
   * - `siprec.stopped`
   *
   * @example
   * ```ts
   * const response = await client.calls.actions.stopSiprec(
   *   'call_control_id',
   * );
   * ```
   */
  stopSiprec(
    callControlID: string,
    body: ActionStopSiprecParams,
    options?: RequestOptions,
  ): APIPromise<ActionStopSiprecResponse> {
    return this._client.post(path`/calls/${callControlID}/actions/siprec_stop`, { body, ...options });
  }

  /**
   * Convert text to speech and play it back on the call. If multiple speak text
   * commands are issued consecutively, the audio files will be placed in a queue
   * awaiting playback.
   *
   * **Expected Webhooks:**
   *
   * - `call.speak.started`
   * - `call.speak.ended`
   *
   * @example
   * ```ts
   * const response = await client.calls.actions.speak(
   *   'call_control_id',
   *   { payload: 'Say this on the call', voice: 'female' },
   * );
   * ```
   */
  speak(
    callControlID: string,
    body: ActionSpeakParams,
    options?: RequestOptions,
  ): APIPromise<ActionSpeakResponse> {
    return this._client.post(path`/calls/${callControlID}/actions/speak`, { body, ...options });
  }

  /**
   * Start streaming the media from a call to a specific WebSocket address or
   * Dialogflow connection in near-realtime. Audio will be delivered as
   * base64-encoded RTP payload (raw audio), wrapped in JSON payloads.
   *
   * Please find more details about media streaming messages specification under the
   * [link](https://developers.telnyx.com/docs/voice/programmable-voice/media-streaming).
   *
   * **Expected Webhooks:**
   *
   * - `streaming.started`
   * - `streaming.stopped`
   * - `streaming.failed`
   *
   * @example
   * ```ts
   * const response = await client.calls.actions.startStreaming(
   *   'call_control_id',
   * );
   * ```
   */
  startStreaming(
    callControlID: string,
    body: ActionStartStreamingParams,
    options?: RequestOptions,
  ): APIPromise<ActionStartStreamingResponse> {
    return this._client.post(path`/calls/${callControlID}/actions/streaming_start`, { body, ...options });
  }

  /**
   * Stop streaming a call to a WebSocket.
   *
   * **Expected Webhooks:**
   *
   * - `streaming.stopped`
   *
   * @example
   * ```ts
   * const response = await client.calls.actions.stopStreaming(
   *   'call_control_id',
   * );
   * ```
   */
  stopStreaming(
    callControlID: string,
    body: ActionStopStreamingParams,
    options?: RequestOptions,
  ): APIPromise<ActionStopStreamingResponse> {
    return this._client.post(path`/calls/${callControlID}/actions/streaming_stop`, { body, ...options });
  }

  /**
   * Start noise suppression on an active call to reduce background noise.
   *
   * @example
   * ```ts
   * const response =
   *   await client.calls.actions.startNoiseSuppression(
   *     'call_control_id',
   *   );
   * ```
   */
  startNoiseSuppression(
    callControlID: string,
    body: ActionStartNoiseSuppressionParams,
    options?: RequestOptions,
  ): APIPromise<ActionStartNoiseSuppressionResponse> {
    return this._client.post(path`/calls/${callControlID}/actions/suppression_start`, { body, ...options });
  }

  /**
   * Stop noise suppression previously started on an active call.
   *
   * @example
   * ```ts
   * const response =
   *   await client.calls.actions.stopNoiseSuppression(
   *     'call_control_id',
   *   );
   * ```
   */
  stopNoiseSuppression(
    callControlID: string,
    body: ActionStopNoiseSuppressionParams,
    options?: RequestOptions,
  ): APIPromise<ActionStopNoiseSuppressionResponse> {
    return this._client.post(path`/calls/${callControlID}/actions/suppression_stop`, { body, ...options });
  }

  /**
   * Switch the supervisor role for a bridged call. This allows switching between
   * different supervisor modes during an active call
   *
   * @example
   * ```ts
   * const response =
   *   await client.calls.actions.switchSupervisorRole(
   *     'call_control_id',
   *     { role: 'barge' },
   *   );
   * ```
   */
  switchSupervisorRole(
    callControlID: string,
    body: ActionSwitchSupervisorRoleParams,
    options?: RequestOptions,
  ): APIPromise<ActionSwitchSupervisorRoleResponse> {
    return this._client.post(path`/calls/${callControlID}/actions/switch_supervisor_role`, {
      body,
      ...options,
    });
  }

  /**
   * Start real-time transcription. Transcription will stop on call hang-up, or can
   * be initiated via the Transcription stop command.
   *
   * **Expected Webhooks:**
   *
   * - `call.transcription`
   *
   * @example
   * ```ts
   * const response =
   *   await client.calls.actions.startTranscription(
   *     'call_control_id',
   *   );
   * ```
   */
  startTranscription(
    callControlID: string,
    body: ActionStartTranscriptionParams,
    options?: RequestOptions,
  ): APIPromise<ActionStartTranscriptionResponse> {
    return this._client.post(path`/calls/${callControlID}/actions/transcription_start`, { body, ...options });
  }

  /**
   * Stops real-time transcription on the call. Transcription webhooks cease once the
   * command takes effect; the call itself is unaffected.
   *
   * @example
   * ```ts
   * const response =
   *   await client.calls.actions.stopTranscription(
   *     'call_control_id',
   *   );
   * ```
   */
  stopTranscription(
    callControlID: string,
    body: ActionStopTranscriptionParams,
    options?: RequestOptions,
  ): APIPromise<ActionStopTranscriptionResponse> {
    return this._client.post(path`/calls/${callControlID}/actions/transcription_stop`, { body, ...options });
  }

  /**
   * Transfer a call to a new destination. If the transfer is unsuccessful, a
   * `call.hangup` webhook for the other call (Leg B) will be sent indicating that
   * the transfer could not be completed. The original call will remain active and
   * may be issued additional commands, potentially transfering the call to an
   * alternate destination.
   *
   * **Expected Webhooks:**
   *
   * - `call.initiated`
   * - `call.bridged` to Leg B
   * - `call.answered` or `call.hangup`
   * - `call.machine.detection.ended` if `answering_machine_detection` was requested
   * - `call.machine.greeting.ended` if `answering_machine_detection` was requested
   *   to detect the end of machine greeting
   * - `call.machine.premium.detection.ended` if
   *   `answering_machine_detection=premium` was requested
   * - `call.machine.premium.greeting.ended` if `answering_machine_detection=premium`
   *   was requested and a beep was detected
   * - `call.machine.premium.call_screening.detected` if
   *   `answering_machine_detection=premium_ios_call_screening_detection` was
   *   requested and an Apple Call Screening tone was detected
   *
   * @example
   * ```ts
   * const response = await client.calls.actions.transfer(
   *   'call_control_id',
   *   {
   *     to: '+18005550100 or sip:username@sip.telnyx.com;secure=srtp',
   *   },
   * );
   * ```
   */
  transfer(
    callControlID: string,
    body: ActionTransferParams,
    options?: RequestOptions,
  ): APIPromise<ActionTransferResponse> {
    return this._client.post(path`/calls/${callControlID}/actions/transfer`, { body, ...options });
  }

  /**
   * Add messages to the conversation started by an AI assistant on the call.
   *
   * @example
   * ```ts
   * const response =
   *   await client.calls.actions.addAIAssistantMessages(
   *     'call_control_id',
   *   );
   * ```
   */
  addAIAssistantMessages(
    callControlID: string,
    body: ActionAddAIAssistantMessagesParams,
    options?: RequestOptions,
  ): APIPromise<ActionAddAIAssistantMessagesResponse> {
    return this._client.post(path`/calls/${callControlID}/actions/ai_assistant_add_messages`, {
      body,
      ...options,
    });
  }

  /**
   * Add a participant to an existing AI assistant conversation. Use this command to
   * bring an additional call leg into a running AI conversation.
   *
   * @example
   * ```ts
   * const response = await client.calls.actions.joinAIAssistant(
   *   'call_control_id',
   *   {
   *     conversation_id: 'v3:abc123',
   *     participant: { id: 'v3:abc123def456', role: 'user' },
   *   },
   * );
   * ```
   */
  joinAIAssistant(
    callControlID: string,
    body: ActionJoinAIAssistantParams,
    options?: RequestOptions,
  ): APIPromise<ActionJoinAIAssistantResponse> {
    return this._client.post(path`/calls/${callControlID}/actions/ai_assistant_join`, { body, ...options });
  }

  /**
   * Start a Conversation Relay session on an active call. Conversation Relay
   * connects the call audio to your WebSocket so your application can exchange
   * realtime messages with the caller while Telnyx handles speech recognition and
   * text-to-speech. Only one AI Assistant or Conversation Relay session can be
   * active on a call at a time.
   *
   * **Expected Webhooks:**
   *
   * - `call.conversation.ended` - Sent when the Conversation Relay session ends. If
   *   the customer WebSocket disconnects, the webhook payload `reason` is
   *   `customer_disconnect`.
   *
   * @example
   * ```ts
   * const response =
   *   await client.calls.actions.startConversationRelay(
   *     'call_control_id',
   *   );
   * ```
   */
  startConversationRelay(
    callControlID: string,
    body: ActionStartConversationRelayParams,
    options?: RequestOptions,
  ): APIPromise<ActionStartConversationRelayResponse> {
    return this._client.post(path`/calls/${callControlID}/actions/conversation_relay_start`, {
      body,
      ...options,
    });
  }

  /**
   * Stop the active Conversation Relay session on a call.
   *
   * @example
   * ```ts
   * const response =
   *   await client.calls.actions.stopConversationRelay(
   *     'call_control_id',
   *   );
   * ```
   */
  stopConversationRelay(
    callControlID: string,
    body: ActionStopConversationRelayParams,
    options?: RequestOptions,
  ): APIPromise<ActionStopConversationRelayResponse> {
    return this._client.post(path`/calls/${callControlID}/actions/conversation_relay_stop`, {
      body,
      ...options,
    });
  }

  /**
   * Collect payment details from the caller using DTMF and either charge or tokenize
   * the payment method through a configured Pay connector. Pay pauses active call
   * recordings while sensitive payment details are collected.
   *
   * When `payment_token` is supplied, the DTMF collection steps are skipped and the
   * existing token is sent to the connector.
   *
   * **Expected Webhooks:**
   *
   * - `call.payment.progress`
   * - `call.payment.completed`
   * - `call.speak.failed` (only when a prompt cannot be played)
   *
   * **Test mode card numbers:** `4111111111111111` (Visa), `5555555555554444`
   * (Mastercard), `378282246310005` (American Express), `6011111111111117`
   * (Discover), `3065930009020004` (Diners Club), `3566002020360505` (JCB),
   * `6200000000000005` (UnionPay), and `6771798021000008` (Maestro). Test-mode
   * connectors reject other card numbers before contacting the configured processor.
   * The UnionPay and Maestro numbers are accepted for processor testing, but Pay
   * currently does not emit a card type for them.
   *
   * @example
   * ```ts
   * const response = await client.calls.actions.pay(
   *   'call_control_id',
   * );
   * ```
   */
  pay(callControlID: string, body: ActionPayParams, options?: RequestOptions): APIPromise<ActionPayResponse> {
    return this._client.post(path`/calls/${callControlID}/actions/pay`, { body, ...options });
  }
}

export interface AIAssistantJoinParticipant {
  /**
   * The call_control_id of the participant to add to the conversation.
   */
  id: string;

  /**
   * The role of the participant in the conversation.
   */
  role: 'user';

  /**
   * Display name for the participant.
   */
  name?: string;

  /**
   * Determines what happens to the conversation when this participant hangs up.
   */
  on_hangup?: 'continue_conversation' | 'end_conversation';
}

/**
 * Messages sent by the model in response to user messages.
 */
export interface AssistantMessage {
  /**
   * The role of the messages author, in this case `assistant`.
   */
  role: 'assistant';

  /**
   * The contents of the assistant message. Required unless `tool_calls`
   */
  content?: string;

  /**
   * Metadata to add to the message
   */
  metadata?: { [key: string]: unknown };

  /**
   * The tool calls generated by the model, such as function calls.
   */
  tool_calls?: Array<AssistantMessage.ToolCall>;
}

export namespace AssistantMessage {
  /**
   * A call to a function tool created by the model.
   */
  export interface ToolCall {
    /**
     * The ID of the tool call.
     */
    id: string;

    /**
     * The function that the model called.
     */
    function: ToolCall.Function;

    /**
     * The type of the tool. Currently, only `function` is supported.
     */
    type: 'function';
  }

  export namespace ToolCall {
    /**
     * The function that the model called.
     */
    export interface Function {
      /**
       * The name of the function to call.
       */
      name: string;
    }
  }
}

export interface AwsVoiceSettings {
  /**
   * Voice settings provider type
   */
  type: 'aws';

  [k: string]: unknown;
}

export interface CallControlCommandResult {
  result?: string;
}

export interface CallControlCommandResultWithConversationID {
  /**
   * The ID of the conversation created by the command.
   */
  conversation_id?: string;

  result?: string;
}

/**
 * Controls when caller input can interrupt assistant speech. `any` allows speech
 * or DTMF interruptions; `none` disables interruptions; `speech` allows speech
 * only; `dtmf` allows DTMF only.
 */
export type ConversationRelayInterruptible = 'none' | 'any' | 'speech' | 'dtmf';

/**
 * Engine-specific transcription settings for Conversation Relay. This accepts the
 * same provider-specific options used by the Call Transcription Start command,
 * such as `transcription_model`, without requiring the engine discriminator to be
 * repeated inside this object. With Deepgram Flux (`deepgram/flux`),
 * `interim_results`, `eot_threshold` and `eager_eot_threshold` control the interim
 * prompts and the `eagerEndOfTurn` and `turnResumed` frames sent to your WebSocket
 * server.
 */
export interface ConversationRelayTranscriptionEngineConfig {
  /**
   * Deepgram Flux: confidence at which an `eagerEndOfTurn` frame is sent before the
   * final prompt, followed by `turnResumed` if the caller keeps talking. When
   * omitted, these frames are not sent.
   */
  eager_eot_threshold?: number;

  /**
   * Deepgram Flux: confidence required to end the caller's turn.
   */
  eot_threshold?: number;

  /**
   * Deepgram Flux: send interim transcripts as `prompt` frames with `last: false`.
   */
  interim_results?: boolean;

  [k: string]: unknown;
}

/**
 * Language to transcribe. Deepgram's medical and phonecall models support English
 * only.
 */
export type DeepgramEnglishTranscriptionLanguage = 'en' | 'en-US' | 'en-AU' | 'en-GB' | 'en-IN' | 'en-NZ';

export interface DeepgramNova2Config {
  transcription_engine: 'deepgram/nova-2';

  transcription_model: 'deepgram/nova-2';

  /**
   * Nova-2 keyword biasing without intensifiers. Up to 100 terms to bias recognition
   * toward. For weighted biasing, use `keywords_boosting` instead. Supported on
   * Nova-2 models only (`deepgram/nova-2`, `deepgram/nova-2-medical`,
   * `deepgram/nova-2-phonecall`); use `keyterms` on Nova-3 and Flux.
   */
  hints?: Array<string>;

  /**
   * Whether to send also interim results. If set to false, only final results will
   * be sent.
   */
  interim_results?: boolean;

  /**
   * Keywords and their respective intensifiers (boosting values) to improve
   * transcription accuracy for specific words or phrases. The intensifier should be
   * a numeric value. Example: `{"snuffleupagus": 5, "systrom": 2, "krieger": 1}`.
   */
  keywords_boosting?: { [key: string]: number };

  /**
   * Language to use for speech recognition with nova-2 model
   */
  language?:
    | 'bg'
    | 'ca'
    | 'zh-CN'
    | 'zh-Hans'
    | 'zh-TW'
    | 'zh-Hant'
    | 'zh-HK'
    | 'cs'
    | 'da-DK'
    | 'nl-BE'
    | 'en-US'
    | 'en-AU'
    | 'en-GB'
    | 'en-NZ'
    | 'en-IN'
    | 'et'
    | 'fi'
    | 'fr'
    | 'fr-CA'
    | 'de-CH'
    | 'el'
    | 'hi'
    | 'hu'
    | 'id'
    | 'it'
    | 'ja'
    | 'ko-KR'
    | 'lv'
    | 'lt'
    | 'ms'
    | 'no'
    | 'pl'
    | 'pt-BR'
    | 'pt-PT'
    | 'ro'
    | 'ru'
    | 'sk'
    | 'es-419'
    | 'sv-SE'
    | 'th-TH'
    | 'tr'
    | 'uk'
    | 'vi'
    | 'auto_detect';

  /**
   * Enable Deepgram's smart formatting (capitalization, punctuation, and digit
   * normalization). Note: Telnyx defaults this to `true`, overriding Deepgram's
   * underlying default of `false` — omit the field to get a smart-formatted
   * transcript, or set it to `false` to receive the raw lowercase transcript without
   * punctuation.
   */
  smart_format?: boolean;

  /**
   * Number of milliseconds of silence to consider an utterance ended. Ranges from 0
   * to 5000 ms.
   */
  utterance_end_ms?: number;
}

export interface DeepgramNova3Config {
  transcription_engine: 'deepgram/nova-3';

  transcription_model: 'deepgram/nova-3';

  /**
   * Whether to send also interim results. If set to false, only final results will
   * be sent.
   */
  interim_results?: boolean;

  /**
   * Keyterm prompting. Up to 100 domain-specific terms or brand names to bias
   * recognition toward. Supported on Nova-3 and Flux models (`deepgram/nova-3`,
   * `deepgram/nova-3-medical`, `deepgram/flux`, `deepgram/flux-multi`); use `hints`
   * on Nova-2.
   */
  keyterms?: Array<string>;

  /**
   * Keywords and their respective intensifiers (boosting values) to improve
   * transcription accuracy for specific words or phrases. The intensifier should be
   * a numeric value. Example: `{"snuffleupagus": 5, "systrom": 2, "krieger": 1}`.
   */
  keywords_boosting?: { [key: string]: number };

  /**
   * Language to use for speech recognition with nova-3 model
   */
  language?:
    | 'en-US'
    | 'en-AU'
    | 'en-GB'
    | 'en-IN'
    | 'en-NZ'
    | 'de'
    | 'nl'
    | 'sv-SE'
    | 'da-DK'
    | 'es'
    | 'es-419'
    | 'fr'
    | 'fr-CA'
    | 'pt-BR'
    | 'pt-PT'
    | 'auto_detect';

  /**
   * Enable Deepgram's smart formatting (capitalization, punctuation, and digit
   * normalization). Note: Telnyx defaults this to `true`, overriding Deepgram's
   * underlying default of `false` — omit the field to get a smart-formatted
   * transcript, or set it to `false` to receive the raw lowercase transcript without
   * punctuation.
   */
  smart_format?: boolean;

  /**
   * Number of milliseconds of silence to consider an utterance ended. Ranges from 0
   * to 5000 ms.
   */
  utterance_end_ms?: number;
}

/**
 * Developer-provided instructions that the model should follow, regardless of
 * messages sent by the user.
 */
export interface DeveloperMessage {
  /**
   * The contents of the developer message.
   */
  content: string;

  /**
   * The role of the messages author, in this case developer.
   */
  role: 'developer';

  /**
   * Metadata to add to the message
   */
  metadata?: { [key: string]: unknown };
}

export interface ElevenLabsVoiceSettings {
  /**
   * Voice settings provider type
   */
  type: 'elevenlabs';

  /**
   * The `identifier` for an integration secret
   * [/v2/integration_secrets](https://developers.telnyx.com/api/secrets-manager/integration-secrets/create-integration-secret)
   * that refers to your ElevenLabs API key. Warning: Free plans are unlikely to work
   * with this integration.
   */
  api_key_ref?: string;
}

/**
 * Language to use for speech recognition
 */
export type GoogleTranscriptionLanguage =
  | 'af'
  | 'sq'
  | 'am'
  | 'ar'
  | 'hy'
  | 'az'
  | 'eu'
  | 'bn'
  | 'bs'
  | 'bg'
  | 'my'
  | 'ca'
  | 'yue'
  | 'zh'
  | 'hr'
  | 'cs'
  | 'da'
  | 'nl'
  | 'en'
  | 'et'
  | 'fil'
  | 'fi'
  | 'fr'
  | 'gl'
  | 'ka'
  | 'de'
  | 'el'
  | 'gu'
  | 'iw'
  | 'hi'
  | 'hu'
  | 'is'
  | 'id'
  | 'it'
  | 'ja'
  | 'jv'
  | 'kn'
  | 'kk'
  | 'km'
  | 'ko'
  | 'lo'
  | 'lv'
  | 'lt'
  | 'mk'
  | 'ms'
  | 'ml'
  | 'mr'
  | 'mn'
  | 'ne'
  | 'no'
  | 'fa'
  | 'pl'
  | 'pt'
  | 'pa'
  | 'ro'
  | 'ru'
  | 'rw'
  | 'sr'
  | 'si'
  | 'sk'
  | 'sl'
  | 'ss'
  | 'st'
  | 'es'
  | 'su'
  | 'sw'
  | 'sv'
  | 'ta'
  | 'te'
  | 'th'
  | 'tn'
  | 'tr'
  | 'ts'
  | 'uk'
  | 'ur'
  | 'uz'
  | 've'
  | 'vi'
  | 'xh'
  | 'zu';

/**
 * Settings for handling user interruptions during assistant speech
 */
export interface InterruptionSettings {
  /**
   * When true, allows users to interrupt the assistant while speaking
   */
  enable?: boolean;
}

export type Loopcount = string | number;

/**
 * A default prompt string or an ordered list of qualified prompts.
 */
export type PayPromptValue = string | Array<PayPromptValue.PayPromptList>;

export namespace PayPromptValue {
  /**
   * A text-to-speech prompt with optional matching qualifiers.
   */
  export interface PayPromptList {
    /**
     * Text spoken for the payment collection step.
     */
    text: string;

    /**
     * Space-separated 1-based attempt numbers for which this prompt applies.
     */
    attempt?: string;

    /**
     * Lowercase, case-sensitive detected card type for which this prompt applies.
     */
    card_type?:
      | 'visa'
      | 'mastercard'
      | 'amex'
      | 'optima'
      | 'discover'
      | 'diners-club'
      | 'jcb'
      | 'maestro'
      | 'enroute';

    /**
     * Step error for which this prompt applies.
     */
    error_type?:
      | 'timeout'
      | 'invalid-card-number'
      | 'invalid-card-type'
      | 'invalid-date'
      | 'invalid-security-code'
      | 'invalid-postal-code'
      | 'invalid-bank-routing-number'
      | 'invalid-bank-account-number'
      | 'input-matching-failed';
  }
}

export interface SonioxVoiceSettings {
  /**
   * Voice settings provider type
   */
  type: 'soniox';

  /**
   * Shortens the pauses between words.
   */
  reduce_silence?: boolean;

  /**
   * Speaking rate. 1.0 is normal speed.
   */
  speed?: number;
}

export interface StopRecordingRequest {
  /**
   * Use this field to add state to every subsequent webhook. It must be a valid
   * Base-64 encoded string.
   */
  client_state?: string;

  /**
   * Use this field to avoid duplicate commands. Telnyx will ignore any command with
   * the same `command_id` for the same `call_control_id`.
   */
  command_id?: string;

  /**
   * Uniquely identifies the resource.
   */
  recording_id?: string;
}

/**
 * Developer-provided instructions that the model should follow, regardless of
 * messages sent by the user.
 */
export interface SystemMessage {
  /**
   * The contents of the system message.
   */
  content: string;

  /**
   * The role of the messages author, in this case `system`.
   */
  role: 'system';

  /**
   * Metadata to add to the message
   */
  metadata?: { [key: string]: unknown };
}

/**
 * Language to use for speech recognition
 */
export type TelnyxTranscriptionLanguage =
  | 'en'
  | 'zh'
  | 'de'
  | 'es'
  | 'ru'
  | 'ko'
  | 'fr'
  | 'ja'
  | 'pt'
  | 'tr'
  | 'pl'
  | 'ca'
  | 'nl'
  | 'ar'
  | 'sv'
  | 'it'
  | 'id'
  | 'hi'
  | 'fi'
  | 'vi'
  | 'he'
  | 'uk'
  | 'el'
  | 'ms'
  | 'cs'
  | 'ro'
  | 'da'
  | 'hu'
  | 'ta'
  | 'no'
  | 'th'
  | 'ur'
  | 'hr'
  | 'bg'
  | 'lt'
  | 'la'
  | 'mi'
  | 'ml'
  | 'cy'
  | 'sk'
  | 'te'
  | 'fa'
  | 'lv'
  | 'bn'
  | 'sr'
  | 'az'
  | 'sl'
  | 'kn'
  | 'et'
  | 'mk'
  | 'br'
  | 'eu'
  | 'is'
  | 'hy'
  | 'ne'
  | 'mn'
  | 'bs'
  | 'kk'
  | 'sq'
  | 'sw'
  | 'gl'
  | 'mr'
  | 'pa'
  | 'si'
  | 'km'
  | 'sn'
  | 'yo'
  | 'so'
  | 'af'
  | 'oc'
  | 'ka'
  | 'be'
  | 'tg'
  | 'sd'
  | 'gu'
  | 'am'
  | 'yi'
  | 'lo'
  | 'uz'
  | 'fo'
  | 'ht'
  | 'ps'
  | 'tk'
  | 'nn'
  | 'mt'
  | 'sa'
  | 'lb'
  | 'my'
  | 'bo'
  | 'tl'
  | 'mg'
  | 'as'
  | 'tt'
  | 'haw'
  | 'ln'
  | 'ha'
  | 'ba'
  | 'jw'
  | 'su'
  | 'auto_detect';

export interface TelnyxVoiceSettings {
  /**
   * Voice settings provider type
   */
  type: 'telnyx';

  /**
   * The voice speed to be used for the voice. Telnyx `Ultra` voices accept values
   * from 0.6 to 1.5; values outside that range are rejected by the synthesis engine.
   * `Qwen3TTS` and `KokoroTTS` accept the field but do not apply it. Default value
   * is 1.0. Not supported for `Telnyx.Bayan.*` or `Telnyx.Sukhan.*` voices.
   */
  voice_speed?: number;
}

export interface ToolMessage {
  /**
   * The contents of the tool message.
   */
  content: string;

  /**
   * The role of the messages author, in this case `tool`.
   */
  role: 'tool';

  /**
   * Tool call that this message is responding to.
   */
  tool_call_id: string;

  /**
   * Metadata to add to the message
   */
  metadata?: { [key: string]: unknown };
}

/**
 * The settings associated with speech to text for the voice assistant. This is
 * only relevant if the assistant uses a text-to-text language model. Any assistant
 * using a model with native audio support (e.g. `fixie-ai/ultravox-v0_4`) will
 * ignore this field.
 */
export interface TranscriptionConfig {
  /**
   * Integration secret identifier for the key the transcription provider is called
   * with. Required with a community STT engine, whose key belongs to that engine.
   * Also used for Azure transcription regions that require a customer-provided key.
   */
  api_key_ref?: string;

  /**
   * The language of the audio to be transcribed. If not set, or if set to `auto`,
   * supported models will automatically detect the language. Supported and
   * meaningful values depend on the selected transcription `model`. For
   * `deepgram/flux`, supported values are: `auto` (Telnyx language detection
   * controls the language hint), `multi` (no language hint), and language-specific
   * hints `en`, `es`, `fr`, `de`, `hi`, `ru`, `pt`, `ja`, `it`, and `nl`. For
   * `soniox/stt-rt-v4` and `soniox/stt-rt-v6`, `auto` omits the language hint and
   * lets Soniox auto-detect; ISO 639-1 codes (e.g. `en`, `es`) bias detection toward
   * that language. For `assemblyai/universal-3-6-pro` (and its legacy aliases
   * `assemblyai/universal-3-5-pro` and `assemblyai/universal-streaming`), `auto` (or
   * unset) enables native multilingual code-switching; language codes (`en`, `es`,
   * `de`, `fr`, `pt`, `it`, `tr`, `nl`, `sv`, `no`, `da`, `fi`, `hi`, `vi`, `ar`,
   * `he`, `ja`, `zh`, `ur`, `ru`, `ko`, `ca`, `gl`, `ro`, `et`, `fa`, `yue`, `af`,
   * `mr`, `zu`, `xh`, `nn`) bias the session to that language. For
   * `humain/realtime`, supported values are `ar`, `en`, `codeswitch` (Arabic/English
   * code-switching), and `auto` (resolves server-side to code-switching). Unlike
   * other models, `humain/realtime` does not fall back to `auto` when `language` is
   * omitted — omitting it applies `en` instead. For `reson8/turns`, supported values
   * are `auto` (or unset) for automatic language detection, and the language codes
   * `nl`, `en`, `fr`, `fy`, `de`, `it`, `pl`, `pt`, `es`, and `sv` to fix the
   * transcription language. For `cohere/ar-stt`, supported values are `ar` and `en`;
   * unlike other models, this model does not auto-detect and defaults to `ar` when
   * `language` is omitted. For `speechmatics/linden-1`, there is no auto-detect; set
   * a code from Speechmatics' Realtime language list (see
   * `SpeechmaticsTranscriptionLanguage`); unset defaults to `en`, while an explicit
   * `auto`, `auto_beta`, or `multi` is rejected (unlike `speechmatics/standard`,
   * which defaults to `en`).
   */
  language?: string;

  /**
   * The speech to text model to be used by the voice assistant. Supported models
   * include:
   *
   * - `deepgram/flux` (or `flux`) for live streaming turn-taking.
   * - `deepgram/nova-3` and `deepgram/nova-2` for live streaming transcription.
   * - `speechmatics/standard` and `speechmatics/enhanced` for live streaming
   *   transcription.
   * - `speechmatics/linden-1` (preview, vendor-hosted) for live streaming
   *   transcription; no auto-detect, so set `language` from Speechmatics' Realtime
   *   language list (defaults to `en`).
   * - `assemblyai/universal-3-6-pro` (AssemblyAI Universal-3.6 Pro) for live
   *   streaming transcription. The legacy aliases `assemblyai/universal-3-5-pro` and
   *   `assemblyai/universal-streaming` are still accepted and run the same
   *   Universal-3.6 Pro model.
   * - `xai/grok-stt` for live streaming transcription.
   * - `soniox/stt-rt-v4` and `soniox/stt-rt-v6` for live streaming multilingual
   *   transcription with automatic language detection.
   * - `nvidia/parakeet-v3` for multilingual transcription with automatic language
   *   detection.
   * - `omi-health/omi-med-stt-v1` for English-only medical transcription
   *   (Parakeet-based).
   * - `humain/realtime` for live streaming transcription with native Arabic and
   *   Arabic/English code-switching support.
   * - `reson8/turns` for live streaming turn-based transcription of 10 European
   *   languages with automatic language detection.
   * - `cohere/ar-stt` for non-streaming Arabic and English transcription.
   * - `azure/fast` and `azure/realtime`; Azure models require `region`, and
   *   unsupported regions require `api_key_ref`.
   * - `google/latest_long` for non-streaming multilingual transcription.
   * - `distil-whisper/distil-large-v2` for lower-latency English-only non-streaming
   *   transcription.
   * - `openai/whisper-large-v3-turbo` for multilingual non-streaming transcription
   *   with automatic language detection.
   * - Any other `model` is the name of a community STT engine published by another
   *   organization or registered by you (its default model is used), or
   *   `<engine>/<model>` for one of that engine's own models, called with your own
   *   key (`api_key_ref`, required). See
   *   [Community STT engines](/docs/voice/stt/community-engines).
   */
  model?:
    | 'deepgram/flux'
    | 'flux'
    | 'deepgram/nova-3'
    | 'deepgram/nova-2'
    | 'speechmatics/standard'
    | 'speechmatics/enhanced'
    | 'speechmatics/linden-1'
    | 'assemblyai/universal-3-6-pro'
    | 'assemblyai/universal-3-5-pro'
    | 'assemblyai/universal-streaming'
    | 'xai/grok-stt'
    | 'soniox/stt-rt-v4'
    | 'soniox/stt-rt-v6'
    | 'nvidia/parakeet-v3'
    | 'omi-health/omi-med-stt-v1'
    | 'humain/realtime'
    | 'reson8/turns'
    | 'cohere/ar-stt'
    | 'azure/fast'
    | 'azure/realtime'
    | 'google/latest_long'
    | 'distil-whisper/distil-large-v2'
    | 'openai/whisper-large-v3-turbo'
    | (string & {});
}

export interface TranscriptionEngineAConfig {
  /**
   * Enables speaker diarization.
   */
  enable_speaker_diarization?: boolean;

  /**
   * Hints to improve transcription accuracy.
   */
  hints?: Array<string>;

  /**
   * Whether to send also interim results. If set to false, only final results will
   * be sent.
   */
  interim_results?: boolean;

  /**
   * Language to use for speech recognition
   */
  language?: GoogleTranscriptionLanguage;

  /**
   * Defines maximum number of speakers in the conversation.
   */
  max_speaker_count?: number;

  /**
   * Defines minimum number of speakers in the conversation.
   */
  min_speaker_count?: number;

  /**
   * The model to use for transcription.
   */
  model?:
    | 'latest_long'
    | 'latest_short'
    | 'command_and_search'
    | 'phone_call'
    | 'video'
    | 'default'
    | 'medical_conversation'
    | 'medical_dictation';

  /**
   * Enables profanity_filter.
   */
  profanity_filter?: boolean;

  /**
   * Speech context to improve transcription accuracy.
   */
  speech_context?: Array<TranscriptionEngineAConfig.SpeechContext>;

  /**
   * Engine identifier for Google transcription service
   */
  transcription_engine?: 'A';

  /**
   * Enables enhanced transcription, this works for models `phone_call` and `video`.
   */
  use_enhanced?: boolean;
}

export namespace TranscriptionEngineAConfig {
  export interface SpeechContext {
    /**
     * Boost factor for the speech context.
     */
    boost?: number;

    phrases?: Array<string>;
  }
}

export interface TranscriptionEngineAssemblyaiConfig {
  /**
   * Whether to send also interim results. If set to false, only final results will
   * be sent.
   */
  interim_results?: boolean;

  /**
   * Engine identifier for AssemblyAI transcription service
   */
  transcription_engine?: 'AssemblyAI';

  /**
   * The model to use for transcription. `assemblyai/universal-3-6-pro` is the
   * AssemblyAI Universal-3.6 Pro model. `assemblyai/universal-3-5-pro` (the default)
   * and `assemblyai/universal-streaming` are legacy aliases that run the same
   * Universal-3.6 Pro model.
   */
  transcription_model?:
    | 'assemblyai/universal-3-6-pro'
    | 'assemblyai/universal-3-5-pro'
    | 'assemblyai/universal-streaming';
}

export interface TranscriptionEngineAzureConfig {
  /**
   * Azure region to use for speech recognition
   */
  region: 'australiaeast' | 'centralindia' | 'eastus' | 'northcentralus' | 'westeurope' | 'westus2';

  /**
   * Engine identifier for Azure transcription service
   */
  transcription_engine: 'Azure';

  /**
   * Reference to the API key for authentication. See
   * [integration secrets documentation](https://developers.telnyx.com/api/secrets-manager/integration-secrets/create-integration-secret)
   * for details. The parameter is optional as defaults are available for some
   * regions.
   */
  api_key_ref?: string;

  /**
   * Language to use for speech recognition
   */
  language?:
    | 'af'
    | 'am'
    | 'ar'
    | 'bg'
    | 'bn'
    | 'bs'
    | 'ca'
    | 'cs'
    | 'cy'
    | 'da'
    | 'de'
    | 'el'
    | 'en'
    | 'es'
    | 'et'
    | 'eu'
    | 'fa'
    | 'fi'
    | 'fr'
    | 'ga'
    | 'gl'
    | 'gu'
    | 'he'
    | 'hi'
    | 'hr'
    | 'hu'
    | 'hy'
    | 'id'
    | 'is'
    | 'it'
    | 'ja'
    | 'ka'
    | 'kk'
    | 'km'
    | 'kn'
    | 'ko'
    | 'lo'
    | 'lt'
    | 'lv'
    | 'mk'
    | 'ml'
    | 'mn'
    | 'mr'
    | 'ms'
    | 'mt'
    | 'my'
    | 'nb'
    | 'ne'
    | 'nl'
    | 'pl'
    | 'ps'
    | 'pt'
    | 'ro'
    | 'ru'
    | 'si'
    | 'sk'
    | 'sl'
    | 'so'
    | 'sq'
    | 'sr'
    | 'sv'
    | 'sw'
    | 'ta'
    | 'te'
    | 'th'
    | 'tr'
    | 'uk'
    | 'ur'
    | 'uz'
    | 'vi'
    | 'wuu'
    | 'yue'
    | 'zh'
    | 'zu'
    | 'auto';
}

export interface TranscriptionEngineBConfig {
  /**
   * Language to use for speech recognition
   */
  language?: TelnyxTranscriptionLanguage;

  /**
   * Engine identifier for Telnyx transcription service
   */
  transcription_engine?: 'B';

  /**
   * The model to use for transcription.
   */
  transcription_model?: 'openai/whisper-tiny' | 'openai/whisper-large-v3-turbo';
}

export interface TranscriptionEngineCohereConfig {
  /**
   * The language of the audio to be transcribed. Unlike other self-hosted models,
   * Cohere does not auto-detect the language; `auto` is not supported.
   */
  language?: 'ar' | 'en';

  /**
   * Engine identifier for Cohere transcription service
   */
  transcription_engine?: 'Cohere';

  /**
   * The model to use for transcription.
   */
  transcription_model?: 'cohere/ar-stt';
}

/**
 * Deepgram Nova-2 specialty models: `deepgram/nova-2-medical` (medical vocabulary)
 * and `deepgram/nova-2-phonecall` (low-bandwidth phone audio). English only.
 */
export type TranscriptionEngineDeepgramConfig =
  | DeepgramNova2Config
  | TranscriptionEngineDeepgramConfig.DeepgramNova2SpecialtyConfig
  | DeepgramNova3Config
  | TranscriptionEngineDeepgramConfig.DeepgramNova3MedicalConfig
  | TranscriptionEngineDeepgramConfig.DeepgramFluxConfig
  | TranscriptionEngineDeepgramConfig.DeepgramFluxMultiConfig;

export namespace TranscriptionEngineDeepgramConfig {
  /**
   * Deepgram Nova-2 specialty models: `deepgram/nova-2-medical` (medical vocabulary)
   * and `deepgram/nova-2-phonecall` (low-bandwidth phone audio). English only.
   */
  export interface DeepgramNova2SpecialtyConfig {
    transcription_engine: 'Deepgram';

    transcription_model: 'deepgram/nova-2-medical' | 'deepgram/nova-2-phonecall';

    /**
     * Nova-2 keyword biasing without intensifiers. Up to 100 terms to bias recognition
     * toward. For weighted biasing, use `keywords_boosting` instead. Supported on
     * Nova-2 models only (`deepgram/nova-2`, `deepgram/nova-2-medical`,
     * `deepgram/nova-2-phonecall`); use `keyterms` on Nova-3 and Flux.
     */
    hints?: Array<string>;

    /**
     * Whether to send also interim results. If set to false, only final results will
     * be sent.
     */
    interim_results?: boolean;

    /**
     * Keywords and their respective intensifiers (boosting values) to improve
     * transcription accuracy for specific words or phrases. The intensifier should be
     * a numeric value. Example: `{"snuffleupagus": 5, "systrom": 2, "krieger": 1}`.
     */
    keywords_boosting?: { [key: string]: number };

    /**
     * Language to transcribe. Deepgram's medical and phonecall models support English
     * only.
     */
    language?: ActionsAPI.DeepgramEnglishTranscriptionLanguage;

    /**
     * Enable Deepgram's smart formatting (capitalization, punctuation, and digit
     * normalization). Note: Telnyx defaults this to `true`, overriding Deepgram's
     * underlying default of `false` — omit the field to get a smart-formatted
     * transcript, or set it to `false` to receive the raw lowercase transcript without
     * punctuation.
     */
    smart_format?: boolean;

    /**
     * Number of milliseconds of silence to consider an utterance ended. Ranges from 0
     * to 5000 ms.
     */
    utterance_end_ms?: number;
  }

  /**
   * Deepgram Nova-3 medical model, tuned for medical vocabulary. English only.
   */
  export interface DeepgramNova3MedicalConfig {
    transcription_engine: 'Deepgram';

    transcription_model: 'deepgram/nova-3-medical';

    /**
     * Whether to send also interim results. If set to false, only final results will
     * be sent.
     */
    interim_results?: boolean;

    /**
     * Keyterm prompting. Up to 100 domain-specific terms or brand names to bias
     * recognition toward. Supported on Nova-3 and Flux models (`deepgram/nova-3`,
     * `deepgram/nova-3-medical`, `deepgram/flux`, `deepgram/flux-multi`); use `hints`
     * on Nova-2.
     */
    keyterms?: Array<string>;

    /**
     * Keywords and their respective intensifiers (boosting values) to improve
     * transcription accuracy for specific words or phrases. The intensifier should be
     * a numeric value. Example: `{"snuffleupagus": 5, "systrom": 2, "krieger": 1}`.
     */
    keywords_boosting?: { [key: string]: number };

    /**
     * Language to transcribe. Deepgram's medical and phonecall models support English
     * only.
     */
    language?: ActionsAPI.DeepgramEnglishTranscriptionLanguage;

    /**
     * Enable Deepgram's smart formatting (capitalization, punctuation, and digit
     * normalization). Note: Telnyx defaults this to `true`, overriding Deepgram's
     * underlying default of `false` — omit the field to get a smart-formatted
     * transcript, or set it to `false` to receive the raw lowercase transcript without
     * punctuation.
     */
    smart_format?: boolean;

    /**
     * Number of milliseconds of silence to consider an utterance ended. Ranges from 0
     * to 5000 ms.
     */
    utterance_end_ms?: number;
  }

  /**
   * Deepgram Flux (English), a conversational speech recognition model with built-in
   * end-of-turn detection. `smart_format`, `utterance_end_ms`, `hints` and
   * `keywords_boosting` do not apply to Flux.
   */
  export interface DeepgramFluxConfig {
    transcription_engine: 'Deepgram';

    transcription_model: 'deepgram/flux';

    /**
     * Whether to send also interim results. If set to false, only final results will
     * be sent.
     */
    interim_results?: boolean;

    /**
     * Keyterm prompting. Up to 100 domain-specific terms or brand names to bias
     * recognition toward. Supported on Nova-3 and Flux models (`deepgram/nova-3`,
     * `deepgram/nova-3-medical`, `deepgram/flux`, `deepgram/flux-multi`); use `hints`
     * on Nova-2.
     */
    keyterms?: Array<string>;

    /**
     * Language to transcribe. `deepgram/flux` supports English only.
     */
    language?: 'en';
  }

  /**
   * Deepgram Flux multilingual, a conversational speech recognition model with
   * built-in end-of-turn detection. `smart_format`, `utterance_end_ms`, `hints` and
   * `keywords_boosting` do not apply to Flux.
   */
  export interface DeepgramFluxMultiConfig {
    transcription_engine: 'Deepgram';

    transcription_model: 'deepgram/flux-multi';

    /**
     * Whether to send also interim results. If set to false, only final results will
     * be sent.
     */
    interim_results?: boolean;

    /**
     * Keyterm prompting. Up to 100 domain-specific terms or brand names to bias
     * recognition toward. Supported on Nova-3 and Flux models (`deepgram/nova-3`,
     * `deepgram/nova-3-medical`, `deepgram/flux`, `deepgram/flux-multi`); use `hints`
     * on Nova-2.
     */
    keyterms?: Array<string>;

    /**
     * Language to transcribe. Flux-multi uses the language as a hint; `auto` lets Flux
     * detect the language.
     */
    language?: 'en' | 'es' | 'fr' | 'de' | 'hi' | 'ru' | 'pt' | 'ja' | 'it' | 'nl' | 'auto';
  }
}

export interface TranscriptionEngineGoogleConfig {
  /**
   * Enables speaker diarization.
   */
  enable_speaker_diarization?: boolean;

  /**
   * Hints to improve transcription accuracy.
   */
  hints?: Array<string>;

  /**
   * Whether to send also interim results. If set to false, only final results will
   * be sent.
   */
  interim_results?: boolean;

  /**
   * Language to use for speech recognition
   */
  language?: GoogleTranscriptionLanguage;

  /**
   * Defines maximum number of speakers in the conversation.
   */
  max_speaker_count?: number;

  /**
   * Defines minimum number of speakers in the conversation.
   */
  min_speaker_count?: number;

  /**
   * The model to use for transcription.
   */
  model?:
    | 'latest_long'
    | 'latest_short'
    | 'command_and_search'
    | 'phone_call'
    | 'video'
    | 'default'
    | 'medical_conversation'
    | 'medical_dictation';

  /**
   * Enables profanity_filter.
   */
  profanity_filter?: boolean;

  /**
   * Speech context to improve transcription accuracy.
   */
  speech_context?: Array<TranscriptionEngineGoogleConfig.SpeechContext>;

  /**
   * Engine identifier for Google transcription service
   */
  transcription_engine?: 'Google';

  /**
   * Enables enhanced transcription, this works for models `phone_call` and `video`.
   */
  use_enhanced?: boolean;
}

export namespace TranscriptionEngineGoogleConfig {
  export interface SpeechContext {
    /**
     * Boost factor for the speech context.
     */
    boost?: number;

    phrases?: Array<string>;
  }
}

export interface TranscriptionEngineHumainConfig {
  /**
   * The language of the audio to be transcribed. `codeswitch` enables Arabic/English
   * code-switching. `auto` resolves server-side to code-switching.
   */
  language?: 'ar' | 'en' | 'codeswitch' | 'auto';

  /**
   * Engine identifier for Humain transcription service
   */
  transcription_engine?: 'Humain';

  /**
   * The model to use for transcription.
   */
  transcription_model?: 'humain/realtime';
}

export interface TranscriptionEngineParakeetConfig {
  /**
   * Whether to send also interim results. If set to false, only final results will
   * be sent.
   */
  interim_results?: boolean;

  /**
   * Engine identifier for Parakeet transcription service
   */
  transcription_engine?: 'Parakeet';

  /**
   * The model to use for transcription.
   */
  transcription_model?: 'nvidia/parakeet-v3' | 'omi-health/omi-med-stt-v1';
}

export interface TranscriptionEngineReson8Config {
  /**
   * The language of the audio to be transcribed. `auto` (the default, also applied
   * when `language` is omitted) enables automatic language detection.
   */
  language?: 'auto' | 'nl' | 'en' | 'fr' | 'fy' | 'de' | 'it' | 'pl' | 'pt' | 'es' | 'sv';

  /**
   * Engine identifier for Reson8 transcription service
   */
  transcription_engine?: 'Reson8';

  /**
   * The model to use for transcription.
   */
  transcription_model?: 'reson8/turns';
}

export interface TranscriptionEngineSonioxConfig {
  /**
   * Engine identifier for Soniox transcription service
   */
  transcription_engine: 'Soniox';

  /**
   * When true, Soniox emits end-of-utterance events at the cadence configured by
   * `max_endpoint_delay_ms`.
   */
  enable_endpoint_detection?: boolean;

  /**
   * Whether to send also interim results. If set to false, only final results will
   * be sent.
   */
  interim_results?: boolean;

  /**
   * ISO 639-1 language hint (e.g. `en`, `es`), or `auto` to omit the hint and let
   * Soniox auto-detect supported languages multilingually.
   */
  language?: string;

  /**
   * Maximum silence (in milliseconds) before Soniox emits an end-of-utterance event.
   * Only honored when `enable_endpoint_detection` is true. Range: 500-3000 ms.
   */
  max_endpoint_delay_ms?: number;

  /**
   * The model to use for transcription.
   */
  transcription_model?: 'soniox/stt-rt-v4' | 'soniox/stt-rt-v6';
}

export interface TranscriptionEngineSpeechmaticsConfig {
  /**
   * Whether to send also interim results. If set to false, only final results will
   * be sent.
   */
  interim_results?: boolean;

  /**
   * Language to use for speech recognition. Accepted values depend on the selected
   * `transcription_model`. `speechmatics/standard` supports: `en`, `ba`, `eu`, `gl`,
   * `ga`, `mt`, `mn`, `sw`, `ug`, `cy`, `ar_en`, `cmn_en`, `en_ms`, `en_ta`, `tl`,
   * `es-bilingual-en`, `cmn_en_ms_ta`. `speechmatics/linden-1` (preview) supports
   * the same languages as Speechmatics Realtime: `ar`, `ar_en`, `ba`, `be`, `bg`,
   * `bn`, `ca`, `cmn`, `cmn_en`, `cmn_en_ms_ta`, `cs`, `cy`, `da`, `de`, `el`, `en`,
   * `en_ms`, `en_ta`, `eo`, `es`, `es-bilingual-en`, `et`, `eu`, `fa`, `fi`, `fr`,
   * `ga`, `gl`, `he`, `hi`, `hr`, `hu`, `ia`, `id`, `it`, `ja`, `ko`, `lt`, `lv`,
   * `mn`, `mr`, `ms`, `mt`, `nl`, `no`, `pl`, `pt`, `ro`, `ru`, `sk`, `sl`, `sv`,
   * `sw`, `ta`, `th`, `tl`, `tr`, `ug`, `uk`, `ur`, `vi`, `yue`, plus the spelling
   * and script variants `en-US`, `en-GB`, `en-AU`, `cmn-Hans`, and `cmn-Hant` (`en`
   * alone uses the default spelling). A value outside the selected model's list is
   * rejected. For `speechmatics/standard`, unset, blank, `auto`, `auto_beta`, or
   * `multi` defaults to `en`; for `speechmatics/linden-1`, only an unset language
   * defaults to `en`, and `auto`, `auto_beta`, or `multi` is rejected.
   */
  language?:
    | 'en'
    | 'ba'
    | 'eu'
    | 'gl'
    | 'ga'
    | 'mt'
    | 'mn'
    | 'sw'
    | 'ug'
    | 'cy'
    | 'ar_en'
    | 'cmn_en'
    | 'en_ms'
    | 'en_ta'
    | 'tl'
    | 'es-bilingual-en'
    | 'cmn_en_ms_ta'
    | 'ar'
    | 'be'
    | 'bg'
    | 'bn'
    | 'ca'
    | 'cmn'
    | 'cs'
    | 'da'
    | 'de'
    | 'el'
    | 'eo'
    | 'es'
    | 'et'
    | 'fa'
    | 'fi'
    | 'fr'
    | 'he'
    | 'hi'
    | 'hr'
    | 'hu'
    | 'ia'
    | 'id'
    | 'it'
    | 'ja'
    | 'ko'
    | 'lt'
    | 'lv'
    | 'mr'
    | 'ms'
    | 'nl'
    | 'no'
    | 'pl'
    | 'pt'
    | 'ro'
    | 'ru'
    | 'sk'
    | 'sl'
    | 'sv'
    | 'ta'
    | 'th'
    | 'tr'
    | 'uk'
    | 'ur'
    | 'vi'
    | 'yue'
    | 'en-US'
    | 'en-GB'
    | 'en-AU'
    | 'cmn-Hans'
    | 'cmn-Hant';

  /**
   * Engine identifier for Speechmatics transcription service
   */
  transcription_engine?: 'Speechmatics';

  /**
   * The model to use for transcription. `speechmatics/linden-1` is a preview,
   * vendor-hosted model with its own language support (see `language`).
   */
  transcription_model?: 'speechmatics/standard' | 'speechmatics/linden-1';
}

export interface TranscriptionEngineTelnyxConfig {
  /**
   * Language to use for speech recognition
   */
  language?: TelnyxTranscriptionLanguage;

  /**
   * Engine identifier for Telnyx transcription service
   */
  transcription_engine?: 'Telnyx';

  /**
   * The model to use for transcription.
   */
  transcription_model?: 'openai/whisper-tiny' | 'openai/whisper-large-v3-turbo';
}

export interface TranscriptionEngineXaiConfig {
  /**
   * Whether to send also interim results. If set to false, only final results will
   * be sent.
   */
  interim_results?: boolean;

  /**
   * Language to use for speech recognition
   */
  language?:
    | 'ar'
    | 'cs'
    | 'da'
    | 'de'
    | 'en'
    | 'es'
    | 'fa'
    | 'fil'
    | 'fr'
    | 'hi'
    | 'id'
    | 'it'
    | 'ja'
    | 'ko'
    | 'mk'
    | 'ms'
    | 'nl'
    | 'pl'
    | 'pt'
    | 'ro'
    | 'ru'
    | 'sv'
    | 'th'
    | 'tr'
    | 'vi';

  /**
   * Engine identifier for xAI transcription service
   */
  transcription_engine?: 'xAI';

  /**
   * The model to use for transcription.
   */
  transcription_model?: 'xai/grok-stt';
}

export interface TranscriptionStartRequest {
  /**
   * Use this field to add state to every subsequent webhook. It must be a valid
   * Base-64 encoded string.
   */
  client_state?: string;

  /**
   * Use this field to avoid duplicate commands. Telnyx will ignore any command with
   * the same `command_id` for the same `call_control_id`.
   */
  command_id?: string;

  /**
   * Engine to use for speech recognition. Legacy values `A` - `Google`, `B` -
   * `Telnyx` are supported for backward compatibility. Any other name is the unique
   * name of a community-registered STT engine, called with the key in
   * `transcription_engine_config.api_key_ref` — see
   * [Community STT engines](/docs/voice/stt/community-engines).
   */
  transcription_engine?:
    | 'Google'
    | 'Telnyx'
    | 'Deepgram'
    | 'Azure'
    | 'xAI'
    | 'AssemblyAI'
    | 'Speechmatics'
    | 'Soniox'
    | 'Parakeet'
    | 'Humain'
    | 'Reson8'
    | 'Cohere'
    | 'A'
    | 'B'
    | (string & {});

  /**
   * Engine-specific settings. For a built-in engine, the object matching
   * `transcription_engine`. For a community engine, its settings: the required
   * `api_key_ref`, and an optional `transcription_model`, `language` and
   * `interim_results`.
   */
  transcription_engine_config?:
    | TranscriptionEngineGoogleConfig
    | TranscriptionEngineTelnyxConfig
    | DeepgramNova2Config
    | TranscriptionStartRequest.DeepgramNova2SpecialtyConfig
    | DeepgramNova3Config
    | TranscriptionStartRequest.DeepgramNova3MedicalConfig
    | TranscriptionStartRequest.DeepgramFluxConfig
    | TranscriptionStartRequest.DeepgramFluxMultiConfig
    | TranscriptionEngineAzureConfig
    | TranscriptionEngineXaiConfig
    | TranscriptionEngineAssemblyaiConfig
    | TranscriptionEngineSpeechmaticsConfig
    | TranscriptionEngineSonioxConfig
    | TranscriptionEngineParakeetConfig
    | TranscriptionEngineHumainConfig
    | TranscriptionEngineReson8Config
    | TranscriptionEngineCohereConfig
    | TranscriptionEngineAConfig
    | TranscriptionEngineBConfig
    | TranscriptionStartRequest.TranscriptionEngineCommunityConfig;

  /**
   * Indicates which leg of the call will be transcribed. Use `inbound` for the leg
   * that requested the transcription, `outbound` for the other leg, and `both` for
   * both legs of the call. Will default to `inbound`.
   */
  transcription_tracks?: string;
}

export namespace TranscriptionStartRequest {
  /**
   * Deepgram Nova-2 specialty models: `deepgram/nova-2-medical` (medical vocabulary)
   * and `deepgram/nova-2-phonecall` (low-bandwidth phone audio). English only.
   */
  export interface DeepgramNova2SpecialtyConfig {
    transcription_engine: 'Deepgram';

    transcription_model: 'deepgram/nova-2-medical' | 'deepgram/nova-2-phonecall';

    /**
     * Nova-2 keyword biasing without intensifiers. Up to 100 terms to bias recognition
     * toward. For weighted biasing, use `keywords_boosting` instead. Supported on
     * Nova-2 models only (`deepgram/nova-2`, `deepgram/nova-2-medical`,
     * `deepgram/nova-2-phonecall`); use `keyterms` on Nova-3 and Flux.
     */
    hints?: Array<string>;

    /**
     * Whether to send also interim results. If set to false, only final results will
     * be sent.
     */
    interim_results?: boolean;

    /**
     * Keywords and their respective intensifiers (boosting values) to improve
     * transcription accuracy for specific words or phrases. The intensifier should be
     * a numeric value. Example: `{"snuffleupagus": 5, "systrom": 2, "krieger": 1}`.
     */
    keywords_boosting?: { [key: string]: number };

    /**
     * Language to transcribe. Deepgram's medical and phonecall models support English
     * only.
     */
    language?: ActionsAPI.DeepgramEnglishTranscriptionLanguage;

    /**
     * Enable Deepgram's smart formatting (capitalization, punctuation, and digit
     * normalization). Note: Telnyx defaults this to `true`, overriding Deepgram's
     * underlying default of `false` — omit the field to get a smart-formatted
     * transcript, or set it to `false` to receive the raw lowercase transcript without
     * punctuation.
     */
    smart_format?: boolean;

    /**
     * Number of milliseconds of silence to consider an utterance ended. Ranges from 0
     * to 5000 ms.
     */
    utterance_end_ms?: number;
  }

  /**
   * Deepgram Nova-3 medical model, tuned for medical vocabulary. English only.
   */
  export interface DeepgramNova3MedicalConfig {
    transcription_engine: 'Deepgram';

    transcription_model: 'deepgram/nova-3-medical';

    /**
     * Whether to send also interim results. If set to false, only final results will
     * be sent.
     */
    interim_results?: boolean;

    /**
     * Keyterm prompting. Up to 100 domain-specific terms or brand names to bias
     * recognition toward. Supported on Nova-3 and Flux models (`deepgram/nova-3`,
     * `deepgram/nova-3-medical`, `deepgram/flux`, `deepgram/flux-multi`); use `hints`
     * on Nova-2.
     */
    keyterms?: Array<string>;

    /**
     * Keywords and their respective intensifiers (boosting values) to improve
     * transcription accuracy for specific words or phrases. The intensifier should be
     * a numeric value. Example: `{"snuffleupagus": 5, "systrom": 2, "krieger": 1}`.
     */
    keywords_boosting?: { [key: string]: number };

    /**
     * Language to transcribe. Deepgram's medical and phonecall models support English
     * only.
     */
    language?: ActionsAPI.DeepgramEnglishTranscriptionLanguage;

    /**
     * Enable Deepgram's smart formatting (capitalization, punctuation, and digit
     * normalization). Note: Telnyx defaults this to `true`, overriding Deepgram's
     * underlying default of `false` — omit the field to get a smart-formatted
     * transcript, or set it to `false` to receive the raw lowercase transcript without
     * punctuation.
     */
    smart_format?: boolean;

    /**
     * Number of milliseconds of silence to consider an utterance ended. Ranges from 0
     * to 5000 ms.
     */
    utterance_end_ms?: number;
  }

  /**
   * Deepgram Flux (English), a conversational speech recognition model with built-in
   * end-of-turn detection. `smart_format`, `utterance_end_ms`, `hints` and
   * `keywords_boosting` do not apply to Flux.
   */
  export interface DeepgramFluxConfig {
    transcription_engine: 'Deepgram';

    transcription_model: 'deepgram/flux';

    /**
     * Whether to send also interim results. If set to false, only final results will
     * be sent.
     */
    interim_results?: boolean;

    /**
     * Keyterm prompting. Up to 100 domain-specific terms or brand names to bias
     * recognition toward. Supported on Nova-3 and Flux models (`deepgram/nova-3`,
     * `deepgram/nova-3-medical`, `deepgram/flux`, `deepgram/flux-multi`); use `hints`
     * on Nova-2.
     */
    keyterms?: Array<string>;

    /**
     * Language to transcribe. `deepgram/flux` supports English only.
     */
    language?: 'en';
  }

  /**
   * Deepgram Flux multilingual, a conversational speech recognition model with
   * built-in end-of-turn detection. `smart_format`, `utterance_end_ms`, `hints` and
   * `keywords_boosting` do not apply to Flux.
   */
  export interface DeepgramFluxMultiConfig {
    transcription_engine: 'Deepgram';

    transcription_model: 'deepgram/flux-multi';

    /**
     * Whether to send also interim results. If set to false, only final results will
     * be sent.
     */
    interim_results?: boolean;

    /**
     * Keyterm prompting. Up to 100 domain-specific terms or brand names to bias
     * recognition toward. Supported on Nova-3 and Flux models (`deepgram/nova-3`,
     * `deepgram/nova-3-medical`, `deepgram/flux`, `deepgram/flux-multi`); use `hints`
     * on Nova-2.
     */
    keyterms?: Array<string>;

    /**
     * Language to transcribe. Flux-multi uses the language as a hint; `auto` lets Flux
     * detect the language.
     */
    language?: 'en' | 'es' | 'fr' | 'de' | 'hi' | 'ru' | 'pt' | 'ja' | 'it' | 'nl' | 'auto';
  }

  /**
   * Settings for a community STT engine, used with the engine's name in
   * `transcription_engine` (any name that is not a built-in engine). See
   * [Community STT engines](/docs/voice/stt/community-engines).
   */
  export interface TranscriptionEngineCommunityConfig {
    /**
     * The identifier of the
     * [integration secret](/api-reference/integration-secrets/create-a-secret) in your
     * organization that holds the key the engine expects. The engine is called with
     * your own key: Telnyx holds none for it.
     */
    api_key_ref: string;

    /**
     * Whether to send interim (non-final) transcription results in addition to final
     * ones.
     */
    interim_results?: boolean;

    /**
     * The language of the audio to be transcribed. Unlike the built-in engines, this
     * isn't checked against a fixed list: it is passed through to the registered
     * engine, which accepts the languages its selected model lists. `auto` resolves to
     * that model's language when it lists only one.
     */
    language?: string;

    /**
     * One of the community engine's own models, as listed in its `models`. Without it,
     * the engine's default model is used.
     */
    transcription_model?: string;
  }
}

/**
 * Messages sent by an end user
 */
export interface UserMessage {
  /**
   * The contents of the user message.
   */
  content: string;

  /**
   * The role of the messages author, in this case `user`.
   */
  role: 'user';

  /**
   * Metadata to add to the message
   */
  metadata?: { [key: string]: unknown };
}

export interface ActionAddAIAssistantMessagesResponse {
  data?: CallControlCommandResult;
}

export interface ActionAnswerResponse {
  data?: ActionAnswerResponse.Data;
}

export namespace ActionAnswerResponse {
  export interface Data {
    /**
     * The ID of the recording. Only present when the record parameter is set to
     * record-from-answer.
     */
    recording_id?: string;

    result?: string;
  }
}

export interface ActionBridgeResponse {
  data?: CallControlCommandResult;
}

export interface ActionEnqueueResponse {
  data?: CallControlCommandResult;
}

export interface ActionGatherResponse {
  data?: CallControlCommandResult;
}

export interface ActionGatherUsingAIResponse {
  data?: CallControlCommandResultWithConversationID;
}

export interface ActionGatherUsingAudioResponse {
  data?: CallControlCommandResult;
}

export interface ActionGatherUsingSpeakResponse {
  data?: CallControlCommandResult;
}

export interface ActionHangupResponse {
  data?: CallControlCommandResult;
}

export interface ActionJoinAIAssistantResponse {
  data?: CallControlCommandResultWithConversationID;
}

export interface ActionLeaveQueueResponse {
  data?: CallControlCommandResult;
}

export interface ActionPauseRecordingResponse {
  data?: CallControlCommandResult;
}

export interface ActionPayResponse {
  data?: CallControlCommandResult;
}

export interface ActionReferResponse {
  data?: CallControlCommandResult;
}

export interface ActionRejectResponse {
  data?: CallControlCommandResult;
}

export interface ActionResumeRecordingResponse {
  data?: CallControlCommandResult;
}

export interface ActionSendDtmfResponse {
  data?: CallControlCommandResult;
}

export interface ActionSendSipInfoResponse {
  data?: CallControlCommandResult;
}

export interface ActionSpeakResponse {
  data?: CallControlCommandResult;
}

export interface ActionStartAIAssistantResponse {
  data?: CallControlCommandResultWithConversationID;
}

export interface ActionStartConversationRelayResponse {
  data?: ActionStartConversationRelayResponse.Data;
}

export namespace ActionStartConversationRelayResponse {
  export interface Data {
    /**
     * The ID of the Conversation Relay session created by the command.
     */
    conversation_relay_id?: string;

    result?: string;
  }
}

export interface ActionStartForkingResponse {
  data?: CallControlCommandResult;
}

export interface ActionStartNoiseSuppressionResponse {
  data?: CallControlCommandResult;
}

export interface ActionStartPlaybackResponse {
  data?: CallControlCommandResult;
}

export interface ActionStartRecordingResponse {
  data?: CallControlCommandResult;
}

export interface ActionStartSiprecResponse {
  data?: CallControlCommandResult;
}

export interface ActionStartStreamingResponse {
  data?: CallControlCommandResult;
}

export interface ActionStartTranscriptionResponse {
  data?: CallControlCommandResult;
}

export interface ActionStopAIAssistantResponse {
  data?: CallControlCommandResult;
}

export interface ActionStopConversationRelayResponse {
  data?: CallControlCommandResult;
}

export interface ActionStopForkingResponse {
  data?: CallControlCommandResult;
}

export interface ActionStopGatherResponse {
  data?: CallControlCommandResult;
}

export interface ActionStopNoiseSuppressionResponse {
  data?: CallControlCommandResult;
}

export interface ActionStopPlaybackResponse {
  data?: CallControlCommandResult;
}

export interface ActionStopRecordingResponse {
  data?: CallControlCommandResult;
}

export interface ActionStopSiprecResponse {
  data?: CallControlCommandResult;
}

export interface ActionStopStreamingResponse {
  data?: CallControlCommandResult;
}

export interface ActionStopTranscriptionResponse {
  data?: CallControlCommandResult;
}

export interface ActionSwitchSupervisorRoleResponse {
  data?: CallControlCommandResult;
}

export interface ActionTransferResponse {
  data?: CallControlCommandResult;
}

export interface ActionUpdateClientStateResponse {
  data?: CallControlCommandResult;
}

export interface ActionStartAIAssistantParams {
  /**
   * AI Assistant configuration and per-call overrides. All fields except `id` are
   * optional. Omitted assistant fields use the stored configuration. Supplied
   * `voice_settings` and `transcription` objects replace their stored objects rather
   * than merging individual settings; include every setting you want to retain.
   * `dynamic_variables` are merged, with request values taking precedence.
   */
  assistant?: CallsAPI.CallAssistantRequest;

  /**
   * Use this field to add state to every subsequent webhook. It must be a valid
   * Base-64 encoded string.
   */
  client_state?: string;

  /**
   * Use this field to avoid duplicate commands. Telnyx will ignore any command with
   * the same `command_id` for the same `call_control_id`.
   */
  command_id?: string;

  /**
   * Text that will be played when the assistant starts, if none then nothing will be
   * played when the assistant starts. The greeting can be text for any voice or SSML
   * for `AWS.Polly.<voice_id>` voices. There is a 3,000 character limit.
   */
  greeting?: string;

  /**
   * Settings for handling user interruptions during assistant speech
   */
  interruption_settings?: InterruptionSettings;

  /**
   * A list of messages to seed the conversation history before the assistant starts.
   * Follows the same message format as the `ai_assistant_add_messages` command.
   */
  message_history?: Array<UserMessage | AssistantMessage | ToolMessage | SystemMessage | DeveloperMessage>;

  /**
   * A list of participants to add to the conversation when it starts.
   */
  participants?: Array<AIAssistantJoinParticipant>;

  /**
   * When `true`, a `call.ai_gather.message_history_updated` webhook carrying the
   * full message history is sent each time the conversation message history is
   * updated. The assistant's own `telephony_settings.send_message_history_updates`
   * overrides this value when it is set.
   */
  send_message_history_updates?: boolean;

  /**
   * The settings associated with speech to text for the voice assistant. This is
   * only relevant if the assistant uses a text-to-text language model. Any assistant
   * using a model with native audio support (e.g. `fixie-ai/ultravox-v0_4`) will
   * ignore this field.
   */
  transcription?: TranscriptionConfig;
}

export interface ActionStopAIAssistantParams {
  /**
   * Use this field to add state to every subsequent webhook. It must be a valid
   * Base-64 encoded string.
   */
  client_state?: string;

  /**
   * Use this field to avoid duplicate commands. Telnyx will ignore any command with
   * the same `command_id` for the same `call_control_id`.
   */
  command_id?: string;
}

export interface ActionAnswerParams {
  /**
   * AI Assistant configuration and per-call overrides. All fields except `id` are
   * optional. Omitted assistant fields use the stored configuration. Supplied
   * `voice_settings` and `transcription` objects replace their stored objects rather
   * than merging individual settings; include every setting you want to retain.
   * `dynamic_variables` are merged, with request values taking precedence.
   */
  assistant?: CallsAPI.CallAssistantRequest;

  /**
   * Use this field to set the Billing Group ID for the call. Must be a valid and
   * existing Billing Group ID.
   */
  billing_group_id?: string;

  /**
   * Use this field to add state to every subsequent webhook. It must be a valid
   * Base-64 encoded string.
   */
  client_state?: string;

  /**
   * Use this field to avoid duplicate commands. Telnyx will ignore any command with
   * the same `command_id` for the same `call_control_id`.
   */
  command_id?: string;

  /**
   * Starts a Conversation Relay session automatically when the answered/dialed call
   * is answered. This embedded shape is supported on `answer` and `dial`. It uses
   * public field names (`url`, `dtmf_detection`, `greeting`, `voice`, `language`,
   * etc.) and maps them to the underlying Conversation Relay action. `client_state`,
   * `tts_language`, and `transcription_language` inside this object are ignored; use
   * the parent command's `client_state` and `command_id` fields instead.
   */
  conversation_relay_config?: CallsAPI.ConversationRelayEmbeddedConfig;

  /**
   * Custom headers to be added to the SIP INVITE response.
   */
  custom_headers?: Array<CallsAPI.CustomSipHeader>;

  /**
   * Enables deepfake detection on the call. When enabled, audio from the remote
   * party is streamed to a detection service that analyzes whether the voice is
   * AI-generated. Results are delivered via the `call.deepfake_detection.result`
   * webhook.
   */
  deepfake_detection?: ActionAnswerParams.DeepfakeDetection;

  /**
   * Whether Telnyx reconnects to `stream_url` when the WebSocket connection drops
   * unexpectedly. A reconnect uses the same `stream_url`, including its query
   * string, and the same authentication token. Telnyx currently makes up to 4
   * connection attempts per disconnect, over several seconds. If the connection
   * can't be restored, Telnyx sends a `streaming.failed` webhook and the call
   * continues. When `false`, a disconnect ends the stream; if streaming had already
   * started, Telnyx sends `streaming.stopped` instead of `streaming.failed`. See
   * [Reconnects](https://developers.telnyx.com/docs/voice/programmable-voice/media-streaming#reconnects).
   */
  enable_reconnect?: boolean;

  /**
   * The list of comma-separated codecs in a preferred order for the forked media to
   * be received.
   */
  preferred_codecs?: 'G722,PCMU,PCMA,G729,OPUS,VP8,H264';

  /**
   * Start recording automatically after an event. Disabled by default.
   */
  record?: 'record-from-answer';

  /**
   * Defines which channel should be recorded ('single' or 'dual') when `record` is
   * specified.
   */
  record_channels?: 'single' | 'dual';

  /**
   * The custom recording file name to be used instead of the default `call_leg_id`.
   * Telnyx will still add a Unix timestamp suffix.
   */
  record_custom_file_name?: string;

  /**
   * Defines the format of the recording ('wav' or 'mp3') when `record` is specified.
   */
  record_format?: 'wav' | 'mp3';

  /**
   * Defines the maximum length for the recording in seconds when `record` is
   * specified. The minimum value is 0. The maximum value is 43200. The default value
   * is 0 (infinite).
   */
  record_max_length?: number;

  /**
   * Applies to the recording started with `record`. Silences spoken details of the
   * given kinds in the recording: `pci` (card number, expiry date, security code),
   * `pii` (personal details such as names, phone numbers, addresses and other
   * identifying numbers) and `phi` (health details such as medications, doses and
   * conditions). Redaction works on English speech only. Redacted recordings are
   * charged at the Deepgram speech-to-text rate.
   */
  record_redaction?: Array<'pci' | 'pii' | 'phi'>;

  /**
   * The number of seconds that Telnyx will wait for the recording to be stopped if
   * silence is detected when `record` is specified. The timer only starts when the
   * speech is detected. Please note that call transcription is used to detect
   * silence and the related charge will be applied. The minimum value is 0. The
   * default value is 0 (infinite).
   */
  record_timeout_secs?: number;

  /**
   * The audio track to be recorded. Can be either `both`, `inbound` or `outbound`.
   * If only single track is specified (`inbound`, `outbound`), `channels`
   * configuration is ignored and it will be recorded as mono (single channel).
   */
  record_track?: 'both' | 'inbound' | 'outbound';

  /**
   * When set to `trim-silence`, silence will be removed from the beginning and end
   * of the recording.
   */
  record_trim?: 'trim-silence';

  /**
   * Generate silence RTP packets when no transmission available.
   */
  send_silence_when_idle?: boolean;

  /**
   * SIP headers to be added to the SIP INVITE response. Currently only User-to-User
   * header is supported.
   */
  sip_headers?: Array<CallsAPI.SipHeader>;

  /**
   * Use this field to modify sound effects, for example adjust the pitch.
   */
  sound_modifications?: CallsAPI.SoundModifications;

  /**
   * Indicates codec for bidirectional streaming RTP payloads. Used only with
   * stream_bidirectional_mode=rtp. Case sensitive.
   */
  stream_bidirectional_codec?: CallsAPI.StreamBidirectionalCodec;

  /**
   * Configures method of bidirectional streaming (mp3, rtp).
   */
  stream_bidirectional_mode?: CallsAPI.StreamBidirectionalMode;

  /**
   * Specifies which call legs should receive the bidirectional stream audio.
   */
  stream_bidirectional_target_legs?: CallsAPI.StreamBidirectionalTargetLegs;

  /**
   * Specifies the codec to be used for the streamed audio. When set to 'default' or
   * when transcoding is not possible, the codec from the call will be used.
   */
  stream_codec?: CallsAPI.StreamCodec;

  /**
   * Specifies which track should be streamed.
   */
  stream_track?: 'inbound_track' | 'outbound_track' | 'both_tracks';

  /**
   * The destination WebSocket address where the stream is going to be delivered.
   */
  stream_url?: string;

  /**
   * Enable standalone call transcription upon call answer. The default value is
   * false. Configure this feature with `transcription_config`. To configure speech
   * recognition for an AI assistant, use `assistant.transcription` instead.
   */
  transcription?: boolean;

  transcription_config?: TranscriptionStartRequest;

  /**
   * A map of event types to retry policies. Each retry policy contains an array of
   * `retries_ms` specifying the delays between retry attempts in milliseconds.
   * Maximum 5 retries, total delay cannot exceed 60 seconds.
   */
  webhook_retries_policies?: { [key: string]: ActionAnswerParams.WebhookRetriesPolicies };

  /**
   * Use this field to override the URL for which Telnyx will send subsequent
   * webhooks to for this call.
   */
  webhook_url?: string;

  /**
   * HTTP request type used for `webhook_url`.
   */
  webhook_url_method?: 'POST' | 'GET';

  /**
   * A map of event types to arrays of webhook URLs. When an event of the specified
   * type occurs, the webhook URLs associated with that event type will be called
   * instead of `webhook_url`. Events not mapped here will use the default
   * `webhook_url`.
   */
  webhook_urls?: { [key: string]: Array<string> };

  /**
   * HTTP request method to invoke `webhook_urls`.
   */
  webhook_urls_method?: 'POST' | 'GET';
}

export namespace ActionAnswerParams {
  /**
   * Enables deepfake detection on the call. When enabled, audio from the remote
   * party is streamed to a detection service that analyzes whether the voice is
   * AI-generated. Results are delivered via the `call.deepfake_detection.result`
   * webhook.
   */
  export interface DeepfakeDetection {
    /**
     * Whether deepfake detection is enabled.
     */
    enabled: boolean;

    /**
     * Maximum time in seconds to wait for RTP audio before timing out. If no audio is
     * received within this window, detection stops with an error.
     */
    rtp_timeout?: number;

    /**
     * Maximum time in seconds to wait for a detection result before timing out.
     */
    timeout?: number;
  }

  export interface WebhookRetriesPolicies {
    /**
     * Array of delays in milliseconds between retry attempts. Total sum cannot exceed
     * 60000ms.
     */
    retries_ms?: Array<number>;
  }
}

export interface ActionBridgeParams {
  /**
   * The Call Control ID of the call you want to bridge with, can't be used together
   * with queue parameter or video_room_id parameter.
   */
  call_control_id_to_bridge_with: string;

  /**
   * Use this field to add state to every subsequent webhook. It must be a valid
   * Base-64 encoded string.
   */
  client_state?: string;

  /**
   * Use this field to avoid duplicate commands. Telnyx will ignore any command with
   * the same `command_id` for the same `call_control_id`.
   */
  command_id?: string;

  /**
   * Specifies behavior after the bridge ends. If set to `true`, the current leg will
   * be put on hold after unbridge instead of being hung up.
   */
  hold_after_unbridge?: boolean;

  /**
   * When enabled, DTMF tones are not passed to the call participant. The webhooks
   * containing the DTMF information will be sent.
   */
  mute_dtmf?: 'none' | 'both' | 'self' | 'opposite';

  /**
   * Specifies behavior after the bridge ends (i.e. the opposite leg either hangs up
   * or is transferred). If supplied with the value `self`, the current leg will be
   * parked after unbridge. If not set, the default behavior is to hang up the leg.
   */
  park_after_unbridge?: string;

  /**
   * Specifies whether to play a ringtone if the call you want to bridge with has not
   * yet been answered.
   */
  play_ringtone?: boolean;

  /**
   * When set to `true`, it prevents bridging if the target call is already bridged
   * to another call. Disabled by default.
   */
  prevent_double_bridge?: boolean;

  /**
   * The name of the queue you want to bridge with, can't be used together with
   * call_control_id parameter or video_room_id parameter. Bridging with a queue
   * means bridging with the first call in the queue. The call will always be removed
   * from the queue regardless of whether bridging succeeds. Returns an error when
   * the queue is empty.
   */
  queue?: string;

  /**
   * Start recording automatically after an event. Disabled by default.
   */
  record?: 'record-from-answer';

  /**
   * Defines which channel should be recorded ('single' or 'dual') when `record` is
   * specified.
   */
  record_channels?: 'single' | 'dual';

  /**
   * The custom recording file name to be used instead of the default `call_leg_id`.
   * Telnyx will still add a Unix timestamp suffix.
   */
  record_custom_file_name?: string;

  /**
   * Defines the format of the recording ('wav' or 'mp3') when `record` is specified.
   */
  record_format?: 'wav' | 'mp3';

  /**
   * Defines the maximum length for the recording in seconds when `record` is
   * specified. The minimum value is 0. The maximum value is 43200. The default value
   * is 0 (infinite).
   */
  record_max_length?: number;

  /**
   * Applies to the recording started with `record`. Silences spoken details of the
   * given kinds in the recording: `pci` (card number, expiry date, security code),
   * `pii` (personal details such as names, phone numbers, addresses and other
   * identifying numbers) and `phi` (health details such as medications, doses and
   * conditions). Redaction works on English speech only. Redacted recordings are
   * charged at the Deepgram speech-to-text rate.
   */
  record_redaction?: Array<'pci' | 'pii' | 'phi'>;

  /**
   * The number of seconds that Telnyx will wait for the recording to be stopped if
   * silence is detected when `record` is specified. The timer only starts when the
   * speech is detected. Please note that call transcription is used to detect
   * silence and the related charge will be applied. The minimum value is 0. The
   * default value is 0 (infinite).
   */
  record_timeout_secs?: number;

  /**
   * The audio track to be recorded. Can be either `both`, `inbound` or `outbound`.
   * If only single track is specified (`inbound`, `outbound`), `channels`
   * configuration is ignored and it will be recorded as mono (single channel).
   */
  record_track?: 'both' | 'inbound' | 'outbound';

  /**
   * When set to `trim-silence`, silence will be removed from the beginning and end
   * of the recording.
   */
  record_trim?: 'trim-silence';

  /**
   * Specifies which country ringtone to play when `play_ringtone` is set to `true`.
   * If not set, the US ringtone will be played.
   */
  ringtone?:
    | 'at'
    | 'au'
    | 'be'
    | 'bg'
    | 'br'
    | 'ch'
    | 'cl'
    | 'cn'
    | 'cz'
    | 'de'
    | 'dk'
    | 'ee'
    | 'es'
    | 'fi'
    | 'fr'
    | 'gr'
    | 'hu'
    | 'il'
    | 'in'
    | 'it'
    | 'jp'
    | 'lt'
    | 'mx'
    | 'my'
    | 'nl'
    | 'no'
    | 'nz'
    | 'ph'
    | 'pl'
    | 'pt'
    | 'ru'
    | 'se'
    | 'sg'
    | 'th'
    | 'tw'
    | 'uk'
    | 'us-old'
    | 'us'
    | 've'
    | 'za';

  /**
   * The additional parameter that will be passed to the video conference. It is a
   * text field and the user can decide how to use it. For example, you can set the
   * participant name or pass JSON text. It can be used only with video_room_id
   * parameter.
   */
  video_room_context?: string;

  /**
   * The ID of the video room you want to bridge with, can't be used together with
   * call_control_id parameter or queue parameter.
   */
  video_room_id?: string;
}

export interface ActionUpdateClientStateParams {
  /**
   * Use this field to add state to every subsequent webhook. It must be a valid
   * Base-64 encoded string.
   */
  client_state: string;
}

export interface ActionEnqueueParams {
  /**
   * The name of the queue the call should be put in. If a queue with a given name
   * doesn't exist yet it will be created.
   */
  queue_name: string;

  /**
   * Use this field to add state to every subsequent webhook. It must be a valid
   * Base-64 encoded string.
   */
  client_state?: string;

  /**
   * Use this field to avoid duplicate commands. Telnyx will ignore any command with
   * the same `command_id` for the same `call_control_id`.
   */
  command_id?: string;

  /**
   * If set to true, the call will remain in the queue after hangup. In this case
   * bridging to such call will fail with necessary information needed to
   * re-establish the call.
   */
  keep_after_hangup?: boolean;

  /**
   * The maximum number of calls allowed in the queue at a given time. Can't be
   * modified for an existing queue.
   */
  max_size?: number;

  /**
   * The number of seconds after which the call will be removed from the queue.
   */
  max_wait_time_secs?: number;
}

export interface ActionStartForkingParams {
  /**
   * Use this field to add state to every subsequent webhook. It must be a valid
   * Base-64 encoded string.
   */
  client_state?: string;

  /**
   * Use this field to avoid duplicate commands. Telnyx will ignore any command with
   * the same `command_id` for the same `call_control_id`.
   */
  command_id?: string;

  /**
   * The network target, <udp:ip_address:port>, where the call's incoming RTP media
   * packets should be forwarded.
   */
  rx?: string;

  /**
   * Optionally specify a media type to stream. If `decrypted` selected, Telnyx will
   * decrypt incoming SIP media before forking to the target. `rx` and `tx` are
   * required fields if `decrypted` selected.
   */
  stream_type?: 'decrypted';

  /**
   * The network target, <udp:ip_address:port>, where the call's outgoing RTP media
   * packets should be forwarded.
   */
  tx?: string;
}

export interface ActionStopForkingParams {
  /**
   * Use this field to add state to every subsequent webhook. It must be a valid
   * Base-64 encoded string.
   */
  client_state?: string;

  /**
   * Use this field to avoid duplicate commands. Telnyx will ignore any command with
   * the same `command_id` for the same `call_control_id`.
   */
  command_id?: string;

  /**
   * Optionally specify a `stream_type`. This should match the `stream_type` that was
   * used in `fork_start` command to properly stop the fork.
   */
  stream_type?: 'raw' | 'decrypted';
}

export interface ActionGatherParams {
  /**
   * Use this field to add state to every subsequent webhook. It must be a valid
   * Base-64 encoded string.
   */
  client_state?: string;

  /**
   * Use this field to avoid duplicate commands. Telnyx will ignore any command with
   * the same `command_id` for the same `call_control_id`.
   */
  command_id?: string;

  /**
   * An id that will be sent back in the corresponding `call.gather.ended` webhook.
   * Will be randomly generated if not specified.
   */
  gather_id?: string;

  /**
   * The number of milliseconds to wait for the first DTMF.
   */
  initial_timeout_millis?: number;

  /**
   * The number of milliseconds to wait for input between digits.
   */
  inter_digit_timeout_millis?: number;

  /**
   * The maximum number of digits to fetch. This parameter has a maximum value
   * of 128.
   */
  maximum_digits?: number;

  /**
   * The minimum number of digits to fetch. This parameter has a minimum value of 1.
   */
  minimum_digits?: number;

  /**
   * The digit used to terminate input if fewer than `maximum_digits` digits have
   * been gathered. Set to an empty string to disable the terminating digit entirely,
   * so that a digit such as `#` can be collected as input per `valid_digits`.
   */
  terminating_digit?: string;

  /**
   * The number of milliseconds to wait to complete the request.
   */
  timeout_millis?: number;

  /**
   * A list of all digits accepted as valid.
   */
  valid_digits?: string;
}

export interface ActionStopGatherParams {
  /**
   * Use this field to add state to every subsequent webhook. It must be a valid
   * Base-64 encoded string.
   */
  client_state?: string;

  /**
   * Use this field to avoid duplicate commands. Telnyx will ignore any command with
   * the same `command_id` for the same `call_control_id`.
   */
  command_id?: string;
}

export interface ActionGatherUsingAIParams {
  /**
   * The parameters described as a JSON Schema object that needs to be gathered by
   * the voice assistant. See the
   * [JSON Schema reference](https://json-schema.org/understanding-json-schema) for
   * documentation about the format
   */
  parameters: { [key: string]: unknown };

  /**
   * Assistant configuration including choice of LLM, custom instructions, and tools.
   */
  assistant?: AssistantsAPI.Assistant;

  /**
   * Use this field to add state to every subsequent webhook. It must be a valid
   * Base-64 encoded string.
   */
  client_state?: string;

  /**
   * Use this field to avoid duplicate commands. Telnyx will ignore any command with
   * the same `command_id` for the same `call_control_id`.
   */
  command_id?: string;

  /**
   * Text that will be played when the gathering has finished. There is a 3,000
   * character limit.
   */
  gather_ended_speech?: string;

  /**
   * Text that will be played when the gathering starts, if none then nothing will be
   * played when the gathering starts. The greeting can be text for any voice or SSML
   * for `AWS.Polly.<voice_id>` voices. There is a 3,000 character limit.
   */
  greeting?: string;

  /**
   * Settings for handling user interruptions during assistant speech
   */
  interruption_settings?: InterruptionSettings;

  /**
   * Language to use for speech recognition
   */
  language?: GoogleTranscriptionLanguage;

  /**
   * The message history you want the voice assistant to be aware of, this can be
   * useful to keep the context of the conversation, or to pass additional
   * information to the voice assistant.
   */
  message_history?: Array<ActionGatherUsingAIParams.MessageHistory>;

  /**
   * Default is `false`. If set to `true`, the voice assistant will send updates to
   * the message history via the `call.ai_gather.message_history_updated` callback in
   * real time as the message history is updated.
   */
  send_message_history_updates?: boolean;

  /**
   * Default is `false`. If set to `true`, the voice assistant will send partial
   * results via the `call.ai_gather.partial_results` callback in real time as
   * individual fields are gathered. If set to `false`, the voice assistant will only
   * send the final result via the `call.ai_gather.ended` callback.
   */
  send_partial_results?: boolean;

  /**
   * The settings associated with speech to text for the voice assistant. This is
   * only relevant if the assistant uses a text-to-text language model. Any assistant
   * using a model with native audio support (e.g. `fixie-ai/ultravox-v0_4`) will
   * ignore this field.
   */
  transcription?: TranscriptionConfig;

  /**
   * The maximum time in milliseconds to wait for user response before timing out.
   */
  user_response_timeout_ms?: number;

  /**
   * The voice to be used by the voice assistant. Currently we support ElevenLabs,
   * Telnyx and AWS voices.
   *
   * **Supported Providers:**
   *
   * - **AWS:** Use `AWS.Polly.<VoiceId>` (e.g., `AWS.Polly.Joanna`). For neural
   *   voices, which provide more realistic, human-like speech, append `-Neural` to
   *   the `VoiceId` (e.g., `AWS.Polly.Joanna-Neural`). Check the
   *   [available voices](https://docs.aws.amazon.com/polly/latest/dg/available-voices.html)
   *   for compatibility.
   * - **Azure:** Use `Azure.<VoiceId>` (e.g., `Azure.en-CA-ClaraNeural`,
   *   `Azure.en-CA-LiamNeural`, `Azure.en-US-BrianMultilingualNeural`,
   *   `Azure.en-US-Ava:DragonHDLatestNeural`). For a complete list of voices, go to
   *   [Azure Voice Gallery](https://speech.microsoft.com/portal/voicegallery).
   * - **ElevenLabs:** Use `ElevenLabs.<ModelId>.<VoiceId>` (e.g.,
   *   `ElevenLabs.BaseModel.John`). The `ModelId` part is optional. To use
   *   ElevenLabs, you must provide your ElevenLabs API key as an integration secret
   *   under `"voice_settings": {"api_key_ref": "<secret_id>"}`. See
   *   [integration secrets documentation](https://developers.telnyx.com/api/secrets-manager/integration-secrets/create-integration-secret)
   *   for details. Check
   *   [available voices](https://elevenlabs.io/docs/api-reference/get-voices).
   * - **Telnyx:** Use `Telnyx.<model_id>.<voice_id>`
   * - **Inworld:** Use `Inworld.<ModelId>.<VoiceId>` (e.g., `Inworld.Mini.Loretta`,
   *   `Inworld.Max.Oliver`, `Inworld.TTS2.Loretta`). Supported models: `Mini`,
   *   `Max`, `TTS2`.
   * - **Fish Audio:** Use `FishAudio.<ModelId>.<VoiceId>` (e.g.,
   *   `FishAudio.s2.1-pro.<reference_id>`). Supported models: `s2.1-pro`, `s2-pro`.
   *   `VoiceId` is a Fish Voice-Library reference ID.
   * - **Soniox:** Use `Soniox.<ModelId>.<VoiceId>` (e.g., `Soniox.tts-rt-v2.Emma`).
   *   Supported model: `tts-rt-v2`. Browse the catalog via the
   *   [Voices API](https://developers.telnyx.com/api-reference/text-to-speech-commands/list-available-voices).
   *   Every voice speaks all supported languages; set `language` to the two-letter
   *   ISO 639-1 code of the text, for example `it`. SSML is not supported. Use
   *   `voice_settings` to configure `speed` (0.7 to 1.3) and `reduce_silence`.
   * - **xAI:** Use `xAI.<VoiceId>` (e.g., `xAI.eve`). Available voices: `eve`,
   *   `ara`, `rex`, `sal`, `leo`.
   * - **Humain:** Use `Humain.<VoiceId>` (e.g., `Humain.sara-ar`). Available voices:
   *   `sara-en`, `abdulaziz-en`, `sara-ar`, `abdulaziz-ar`, `nourah-ar`,
   *   `abdullah-ar`. Native Arabic (Saudi dialect) and English voices only — no
   *   `ModelId` segment.
   */
  voice?: string;

  /**
   * The settings associated with the voice selected
   */
  voice_settings?:
    | ElevenLabsVoiceSettings
    | TelnyxVoiceSettings
    | AwsVoiceSettings
    | Shared.AzureVoiceSettings
    | Shared.ResembleVoiceSettings
    | Shared.XaiVoiceSettings
    | SonioxVoiceSettings;
}

export namespace ActionGatherUsingAIParams {
  export interface MessageHistory {
    /**
     * The content of the message
     */
    content?: string;

    /**
     * The role of the message sender
     */
    role?: 'assistant' | 'user';
  }
}

export interface ActionGatherUsingAudioParams {
  /**
   * The URL of a file to be played back at the beginning of each prompt. The URL can
   * point to either a WAV or MP3 file. media_name and audio_url cannot be used
   * together in one request.
   */
  audio_url?: string;

  /**
   * Use this field to add state to every subsequent webhook. It must be a valid
   * Base-64 encoded string.
   */
  client_state?: string;

  /**
   * Use this field to avoid duplicate commands. Telnyx will ignore any command with
   * the same `command_id` for the same `call_control_id`.
   */
  command_id?: string;

  /**
   * The number of milliseconds to wait for input between digits.
   */
  inter_digit_timeout_millis?: number;

  /**
   * The URL of a file to play when digits don't match the `valid_digits` parameter
   * or the number of digits is not between `min` and `max`. The URL can point to
   * either a WAV or MP3 file. invalid_media_name and invalid_audio_url cannot be
   * used together in one request.
   */
  invalid_audio_url?: string;

  /**
   * The media_name of a file to be played back when digits don't match the
   * `valid_digits` parameter or the number of digits is not between `min` and `max`.
   * The media_name must point to a file previously uploaded to
   * api.telnyx.com/v2/media by the same user/organization. The file must either be a
   * WAV or MP3 file.
   */
  invalid_media_name?: string;

  /**
   * The maximum number of digits to fetch. This parameter has a maximum value
   * of 128.
   */
  maximum_digits?: number;

  /**
   * The maximum number of times the file should be played if there is no input from
   * the user on the call.
   */
  maximum_tries?: number;

  /**
   * The media_name of a file to be played back at the beginning of each prompt. The
   * media_name must point to a file previously uploaded to api.telnyx.com/v2/media
   * by the same user/organization. The file must either be a WAV or MP3 file.
   */
  media_name?: string;

  /**
   * The minimum number of digits to fetch. This parameter has a minimum value of 1.
   */
  minimum_digits?: number;

  /**
   * The digit used to terminate input if fewer than `maximum_digits` digits have
   * been gathered. Set to an empty string to disable the terminating digit entirely,
   * so that a digit such as `#` can be collected as input per `valid_digits`.
   */
  terminating_digit?: string;

  /**
   * The number of milliseconds to wait for a DTMF response after file playback ends
   * before a replaying the sound file.
   */
  timeout_millis?: number;

  /**
   * A list of all digits accepted as valid.
   */
  valid_digits?: string;
}

export interface ActionGatherUsingSpeakParams {
  /**
   * The text or SSML to be converted into speech. There is a 3,000 character limit.
   */
  payload: string;

  /**
   * Specifies the voice used in speech synthesis.
   *
   * - Define voices using the format `<Provider>.<Model>.<VoiceId>`. Specifying only
   *   the provider will give default values for voice_id and model_id.
   *
   *   **Supported Providers:**
   *
   * - **AWS:** Use `AWS.Polly.<VoiceId>` (e.g., `AWS.Polly.Joanna`). For neural
   *   voices, which provide more realistic, human-like speech, append `-Neural` to
   *   the `VoiceId` (e.g., `AWS.Polly.Joanna-Neural`). Check the
   *   [available voices](https://docs.aws.amazon.com/polly/latest/dg/available-voices.html)
   *   for compatibility.
   * - **Azure:** Use `Azure.<VoiceId>` (e.g., `Azure.en-CA-ClaraNeural`,
   *   `Azure.en-US-BrianMultilingualNeural`,
   *   `Azure.en-US-Ava:DragonHDLatestNeural`). For a complete list of voices, go to
   *   [Azure Voice Gallery](https://speech.microsoft.com/portal/voicegallery). Use
   *   `voice_settings` to configure custom deployments, regions, or API keys.
   * - **ElevenLabs:** Use `ElevenLabs.<ModelId>.<VoiceId>` (e.g.,
   *   `ElevenLabs.eleven_multilingual_v2.21m00Tcm4TlvDq8ikWAM`). The `ModelId` part
   *   is optional. To use ElevenLabs, you must provide your ElevenLabs API key as an
   *   integration identifier secret in
   *   `"voice_settings": {"api_key_ref": "<secret_identifier>"}`. See
   *   [integration secrets documentation](https://developers.telnyx.com/api/secrets-manager/integration-secrets/create-integration-secret)
   *   for details. Check
   *   [available voices](https://elevenlabs.io/docs/api-reference/get-voices).
   * - **Telnyx:** Use `Telnyx.<model_id>.<voice_id>` (e.g., `Telnyx.KokoroTTS.af`).
   *   Use `voice_settings` to configure voice_speed and other synthesis parameters.
   *   `Bayan` provides Arabic (multiple dialects) and English voices (e.g.,
   *   `Telnyx.Bayan.Ahmed`, `Telnyx.Bayan.Amanda`). `Sukhan` provides Urdu voices
   *   (e.g., `Telnyx.Sukhan.urdu-professor`); `voice_speed` is not supported.
   * - **Minimax:** Use `Minimax.<ModelId>.<VoiceId>` (e.g.,
   *   `Minimax.speech-02-hd.Wise_Woman`). Supported models: `speech-02-turbo`,
   *   `speech-02-hd`, `speech-2.6-turbo`, `speech-2.8-turbo`. Use `voice_settings`
   *   to configure speed, volume, pitch, and language_boost.
   * - **Resemble:** Use `Resemble.<ModelId>.<VoiceId>` (e.g.,
   *   `Resemble.Turbo.Aaron_en-US`). Supported models: `Pro`, `Turbo`, `Urdu`.
   *   `<VoiceId>` is a stock voice name or the ID of a Resemble voice clone. Use
   *   `voice_settings` to configure precision, sample_rate, and format.
   * - **Inworld:** Use `Inworld.<ModelId>.<VoiceId>` (e.g., `Inworld.Mini.Loretta`,
   *   `Inworld.Max.Oliver`, `Inworld.TTS2.Loretta`). Supported models: `Mini`,
   *   `Max`, `TTS2`. Use `voice_settings` to configure `delivery_mode` (`STABLE`,
   *   `BALANCED`, `CREATIVE`), supported by `TTS2` only.
   * - **Fish Audio:** Use `FishAudio.<ModelId>.<VoiceId>` (e.g.,
   *   `FishAudio.s2.1-pro.<reference_id>`). Supported models: `s2.1-pro`, `s2-pro`.
   *   `VoiceId` is a Fish Voice-Library reference ID.
   * - **Soniox:** Use `Soniox.<ModelId>.<VoiceId>` (e.g., `Soniox.tts-rt-v2.Emma`).
   *   Supported model: `tts-rt-v2`. Browse the catalog via the
   *   [Voices API](https://developers.telnyx.com/api-reference/text-to-speech-commands/list-available-voices).
   *   Every voice speaks all supported languages; set `language` to the two-letter
   *   ISO 639-1 code of the text, for example `it`. SSML is not supported. Use
   *   `voice_settings` to configure `speed` (0.7 to 1.3) and `reduce_silence`.
   * - **xAI:** Use `xAI.<VoiceId>` (e.g., `xAI.eve`). Available voices: `eve`,
   *   `ara`, `rex`, `sal`, `leo`.
   * - **Humain:** Use `Humain.<VoiceId>` (e.g., `Humain.sara-ar`). Available voices:
   *   `sara-en`, `abdulaziz-en`, `sara-ar`, `abdulaziz-ar`, `nourah-ar`,
   *   `abdullah-ar`. Native Arabic (Saudi dialect) and English voices only — no
   *   `ModelId` segment.
   *
   * For service_level basic, you may define the gender of the speaker (male or
   * female).
   */
  voice: string;

  /**
   * Use this field to add state to every subsequent webhook. It must be a valid
   * Base-64 encoded string.
   */
  client_state?: string;

  /**
   * Use this field to avoid duplicate commands. Telnyx will ignore any command with
   * the same `command_id` for the same `call_control_id`.
   */
  command_id?: string;

  /**
   * The number of milliseconds to wait for input between digits.
   */
  inter_digit_timeout_millis?: number;

  /**
   * The text or SSML to be converted into speech when digits don't match the
   * `valid_digits` parameter or the number of digits is not between `min` and `max`.
   * There is a 3,000 character limit.
   */
  invalid_payload?: string;

  /**
   * The language you want spoken. This parameter is ignored when a `Polly.*` voice
   * is specified.
   */
  language?:
    | 'arb'
    | 'cmn-CN'
    | 'cy-GB'
    | 'da-DK'
    | 'de-DE'
    | 'en-AU'
    | 'en-GB'
    | 'en-GB-WLS'
    | 'en-IN'
    | 'en-US'
    | 'es-ES'
    | 'es-MX'
    | 'es-US'
    | 'fr-CA'
    | 'fr-FR'
    | 'hi-IN'
    | 'is-IS'
    | 'it-IT'
    | 'ja-JP'
    | 'ko-KR'
    | 'nb-NO'
    | 'nl-NL'
    | 'pl-PL'
    | 'pt-BR'
    | 'pt-PT'
    | 'ro-RO'
    | 'ru-RU'
    | 'sv-SE'
    | 'tr-TR';

  /**
   * The maximum number of digits to fetch. This parameter has a maximum value
   * of 128.
   */
  maximum_digits?: number;

  /**
   * The maximum number of times that a file should be played back if there is no
   * input from the user on the call.
   */
  maximum_tries?: number;

  /**
   * The minimum number of digits to fetch. This parameter has a minimum value of 1.
   */
  minimum_digits?: number;

  /**
   * The type of the provided payload. The payload can either be plain text, or
   * Speech Synthesis Markup Language (SSML).
   */
  payload_type?: 'text' | 'ssml';

  /**
   * This parameter impacts speech quality, language options and payload types. When
   * using `basic`, only the `en-US` language and payload type `text` are allowed.
   */
  service_level?: 'basic' | 'premium';

  /**
   * The digit used to terminate input if fewer than `maximum_digits` digits have
   * been gathered. Set to an empty string to disable the terminating digit entirely,
   * so that a digit such as `#` can be collected as input per `valid_digits`.
   */
  terminating_digit?: string;

  /**
   * The number of milliseconds to wait for a DTMF response after speak ends before a
   * replaying the sound file.
   */
  timeout_millis?: number;

  /**
   * A list of all digits accepted as valid.
   */
  valid_digits?: string;

  /**
   * The settings associated with the voice selected
   */
  voice_settings?:
    | ElevenLabsVoiceSettings
    | TelnyxVoiceSettings
    | AwsVoiceSettings
    | Shared.MinimaxVoiceSettings
    | Shared.AzureVoiceSettings
    | Shared.ResembleVoiceSettings
    | Shared.InworldVoiceSettings
    | Shared.XaiVoiceSettings
    | SonioxVoiceSettings;
}

export interface ActionHangupParams {
  /**
   * Use this field to add state to every subsequent webhook. It must be a valid
   * Base-64 encoded string.
   */
  client_state?: string;

  /**
   * Use this field to avoid duplicate commands. Telnyx will ignore any command with
   * the same `command_id` for the same `call_control_id`.
   */
  command_id?: string;

  /**
   * Custom headers to be added to the SIP BYE message.
   */
  custom_headers?: Array<CallsAPI.CustomSipHeader>;

  /**
   * Text for the SIP `Reason` header (RFC 3326) sent when cancelling an unanswered
   * outbound leg. The SIP CANCEL carries `Reason: SIP;cause=200;text="<reason>"`;
   * phones such as Poly and Yealink use it to suppress the missed-call entry for a
   * call answered elsewhere. Has no effect on an answered leg or an inbound leg. A
   * hangup sent before the leg's `call.initiated` webhook still hangs up the leg,
   * but without the `Reason` header. Must not contain `"`, `\`, control characters,
   * or characters outside the Basic Multilingual Plane (such as emoji); invalid
   * values are rejected with a 422.
   */
  reason?: string;
}

export interface ActionLeaveQueueParams {
  /**
   * Use this field to add state to every subsequent webhook. It must be a valid
   * Base-64 encoded string.
   */
  client_state?: string;

  /**
   * Use this field to avoid duplicate commands. Telnyx will ignore any command with
   * the same `command_id` for the same `call_control_id`.
   */
  command_id?: string;
}

export interface ActionStartPlaybackParams {
  /**
   * Specifies the type of audio provided in `audio_url` or `playback_content`.
   */
  audio_type?: 'mp3' | 'wav';

  /**
   * The URL of a file to be played back on the call. The URL can point to either a
   * WAV or MP3 file. media_name and audio_url cannot be used together in one
   * request.
   */
  audio_url?: string;

  /**
   * Caches the audio file. Useful when playing the same audio file multiple times
   * during the call.
   */
  cache_audio?: boolean;

  /**
   * Use this field to add state to every subsequent webhook. It must be a valid
   * Base-64 encoded string.
   */
  client_state?: string;

  /**
   * Use this field to avoid duplicate commands. Telnyx will ignore any command with
   * the same `command_id` for the same `call_control_id`.
   */
  command_id?: string;

  /**
   * The number of times the audio file should be played. If supplied, the value must
   * be an integer between 1 and 100, or the special string `infinity` for an endless
   * loop.
   */
  loop?: Loopcount;

  /**
   * The media_name of a file to be played back on the call. The media_name must
   * point to a file previously uploaded to api.telnyx.com/v2/media by the same
   * user/organization. The file must either be a WAV or MP3 file.
   */
  media_name?: string;

  /**
   * When enabled, audio will be mixed on top of any other audio that is actively
   * being played back. Note that `overlay: true` will only work if there is another
   * audio file already being played on the call.
   */
  overlay?: boolean;

  /**
   * Allows a user to provide base64 encoded mp3 or wav. Note: when using this
   * parameter, `media_url` and `media_name` in the `playback_started` and
   * `playback_ended` webhooks will be empty
   */
  playback_content?: string;

  /**
   * When specified, it stops the current audio being played. Specify `current` to
   * stop the current audio being played, and to play the next file in the queue.
   * Specify `all` to stop the current audio file being played and to also clear all
   * audio files from the queue.
   */
  stop?: string;

  /**
   * Specifies the leg or legs on which audio will be played. If supplied, the value
   * must be either `self`, `opposite` or `both`.
   */
  target_legs?: string;
}

export interface ActionStopPlaybackParams {
  /**
   * Use this field to add state to every subsequent webhook. It must be a valid
   * Base-64 encoded string.
   */
  client_state?: string;

  /**
   * Use this field to avoid duplicate commands. Telnyx will ignore any command with
   * the same `command_id` for the same `call_control_id`.
   */
  command_id?: string;

  /**
   * When enabled, it stops the audio being played in the overlay queue.
   */
  overlay?: boolean;

  /**
   * Use `current` to stop the current audio being played. Use `all` to stop the
   * current audio file being played and clear all audio files from the queue.
   */
  stop?: string;
}

export interface ActionPauseRecordingParams {
  /**
   * Use this field to add state to every subsequent webhook. It must be a valid
   * Base-64 encoded string.
   */
  client_state?: string;

  /**
   * Use this field to avoid duplicate commands. Telnyx will ignore any command with
   * the same `command_id` for the same `call_control_id`.
   */
  command_id?: string;

  /**
   * Uniquely identifies the resource.
   */
  recording_id?: string;
}

export interface ActionResumeRecordingParams {
  /**
   * Use this field to add state to every subsequent webhook. It must be a valid
   * Base-64 encoded string.
   */
  client_state?: string;

  /**
   * Use this field to avoid duplicate commands. Telnyx will ignore any command with
   * the same `command_id` for the same `call_control_id`.
   */
  command_id?: string;

  /**
   * Uniquely identifies the resource.
   */
  recording_id?: string;
}

export interface ActionStartRecordingParams {
  /**
   * When `dual`, final audio file will be stereo recorded with the first leg on
   * channel A, and the rest on channel B.
   */
  channels: 'single' | 'dual';

  /**
   * The audio file format used when storing the call recording. Can be either `mp3`
   * or `wav`.
   */
  format: 'wav' | 'mp3';

  /**
   * Use this field to add state to every subsequent webhook. It must be a valid
   * Base-64 encoded string.
   */
  client_state?: string;

  /**
   * Use this field to avoid duplicate commands. Telnyx will ignore any command with
   * the same `command_id` for the same `call_control_id`.
   */
  command_id?: string;

  /**
   * The custom recording file name to be used instead of the default `call_leg_id`.
   * Telnyx will still add a Unix timestamp suffix.
   */
  custom_file_name?: string;

  /**
   * Defines the maximum length for the recording in seconds. The minimum value is 0.
   * The maximum value is 14400. The default value is 0 (infinite)
   */
  max_length?: number;

  /**
   * If enabled, a beep sound will be played at the start of a recording.
   */
  play_beep?: boolean;

  /**
   * The audio track to be recorded. Can be either `both`, `inbound` or `outbound`.
   * If only single track is specified (`inbound`, `outbound`), `channels`
   * configuration is ignored and it will be recorded as mono (single channel).
   */
  recording_track?: 'both' | 'inbound' | 'outbound';

  /**
   * Silences spoken details of the given kinds in the recording: `pci` (card number,
   * expiry date, security code), `pii` (personal details such as names, phone
   * numbers, addresses and other identifying numbers) and `phi` (health details such
   * as medications, doses and conditions). Redaction works on English speech only.
   * Redacted recordings are charged at the Deepgram speech-to-text rate.
   */
  redaction?: Array<'pci' | 'pii' | 'phi'>;

  /**
   * The number of seconds that Telnyx will wait for the recording to be stopped if
   * silence is detected. The timer only starts when the speech is detected. Please
   * note that call transcription is used to detect silence and the related charge
   * will be applied. The minimum value is 0. The default value is 0 (infinite)
   */
  timeout_secs?: number;

  /**
   * Enable post recording transcription. The default value is false.
   */
  transcription?: boolean;

  /**
   * Engine to use for speech recognition. `A` - `Google`, `B` - `Telnyx`,
   * `deepgram/nova-3` - `Deepgram Nova-3`. Note: `deepgram/nova-3` supports only
   * `en` and `en-{Region}` languages. When `redaction` is set, leave this out or set
   * a Deepgram engine.
   */
  transcription_engine?: 'A' | 'B' | 'deepgram/nova-3';

  /**
   * Language code for transcription. Note: Not all languages are supported by all
   * transcription engines (google, telnyx, deepgram). See engine-specific
   * documentation for supported values.
   */
  transcription_language?:
    | 'af'
    | 'af-ZA'
    | 'am'
    | 'am-ET'
    | 'ar'
    | 'ar-AE'
    | 'ar-BH'
    | 'ar-DZ'
    | 'ar-EG'
    | 'ar-IL'
    | 'ar-IQ'
    | 'ar-JO'
    | 'ar-KW'
    | 'ar-LB'
    | 'ar-MA'
    | 'ar-MR'
    | 'ar-OM'
    | 'ar-PS'
    | 'ar-QA'
    | 'ar-SA'
    | 'ar-TN'
    | 'ar-YE'
    | 'as'
    | 'auto_detect'
    | 'az'
    | 'az-AZ'
    | 'ba'
    | 'be'
    | 'bg'
    | 'bg-BG'
    | 'bn'
    | 'bn-BD'
    | 'bn-IN'
    | 'bo'
    | 'br'
    | 'bs'
    | 'bs-BA'
    | 'ca'
    | 'ca-ES'
    | 'cs'
    | 'cs-CZ'
    | 'cy'
    | 'da'
    | 'da-DK'
    | 'de'
    | 'de-AT'
    | 'de-CH'
    | 'de-DE'
    | 'el'
    | 'el-GR'
    | 'en'
    | 'en-AU'
    | 'en-CA'
    | 'en-GB'
    | 'en-GH'
    | 'en-HK'
    | 'en-IE'
    | 'en-IN'
    | 'en-KE'
    | 'en-NG'
    | 'en-NZ'
    | 'en-PH'
    | 'en-PK'
    | 'en-SG'
    | 'en-TZ'
    | 'en-US'
    | 'en-ZA'
    | 'es'
    | 'es-419'
    | 'es-AR'
    | 'es-BO'
    | 'es-CL'
    | 'es-CO'
    | 'es-CR'
    | 'es-DO'
    | 'es-EC'
    | 'es-ES'
    | 'es-GT'
    | 'es-HN'
    | 'es-MX'
    | 'es-NI'
    | 'es-PA'
    | 'es-PE'
    | 'es-PR'
    | 'es-PY'
    | 'es-SV'
    | 'es-US'
    | 'es-UY'
    | 'es-VE'
    | 'et'
    | 'et-EE'
    | 'eu'
    | 'eu-ES'
    | 'fa'
    | 'fa-IR'
    | 'fi'
    | 'fi-FI'
    | 'fil-PH'
    | 'fo'
    | 'fr'
    | 'fr-BE'
    | 'fr-CA'
    | 'fr-CH'
    | 'fr-FR'
    | 'gl'
    | 'gl-ES'
    | 'gu'
    | 'gu-IN'
    | 'ha'
    | 'haw'
    | 'he'
    | 'hi'
    | 'hi-IN'
    | 'hr'
    | 'hr-HR'
    | 'ht'
    | 'hu'
    | 'hu-HU'
    | 'hy'
    | 'hy-AM'
    | 'id'
    | 'id-ID'
    | 'is'
    | 'is-IS'
    | 'it'
    | 'it-CH'
    | 'it-IT'
    | 'iw-IL'
    | 'ja'
    | 'ja-JP'
    | 'jv-ID'
    | 'jw'
    | 'ka'
    | 'ka-GE'
    | 'kk'
    | 'kk-KZ'
    | 'km'
    | 'km-KH'
    | 'kn'
    | 'kn-IN'
    | 'ko'
    | 'ko-KR'
    | 'la'
    | 'lb'
    | 'ln'
    | 'lo'
    | 'lo-LA'
    | 'lt'
    | 'lt-LT'
    | 'lv'
    | 'lv-LV'
    | 'mg'
    | 'mi'
    | 'mk'
    | 'mk-MK'
    | 'ml'
    | 'ml-IN'
    | 'mn'
    | 'mn-MN'
    | 'mr'
    | 'mr-IN'
    | 'ms'
    | 'ms-MY'
    | 'mt'
    | 'my'
    | 'my-MM'
    | 'ne'
    | 'ne-NP'
    | 'nl'
    | 'nl-BE'
    | 'nl-NL'
    | 'nn'
    | 'no'
    | 'no-NO'
    | 'oc'
    | 'pa'
    | 'pa-Guru-IN'
    | 'pl'
    | 'pl-PL'
    | 'ps'
    | 'pt'
    | 'pt-BR'
    | 'pt-PT'
    | 'ro'
    | 'ro-RO'
    | 'ru'
    | 'ru-RU'
    | 'rw-RW'
    | 'sa'
    | 'sd'
    | 'si'
    | 'si-LK'
    | 'sk'
    | 'sk-SK'
    | 'sl'
    | 'sl-SI'
    | 'sn'
    | 'so'
    | 'sq'
    | 'sq-AL'
    | 'sr'
    | 'sr-RS'
    | 'ss-latn-za'
    | 'st-ZA'
    | 'su'
    | 'su-ID'
    | 'sv'
    | 'sv-SE'
    | 'sw'
    | 'sw-KE'
    | 'sw-TZ'
    | 'ta'
    | 'ta-IN'
    | 'ta-LK'
    | 'ta-MY'
    | 'ta-SG'
    | 'te'
    | 'te-IN'
    | 'tg'
    | 'th'
    | 'th-TH'
    | 'tk'
    | 'tl'
    | 'tn-latn-za'
    | 'tr'
    | 'tr-TR'
    | 'ts-ZA'
    | 'tt'
    | 'uk'
    | 'uk-UA'
    | 'ur'
    | 'ur-IN'
    | 'ur-PK'
    | 'uz'
    | 'uz-UZ'
    | 've-ZA'
    | 'vi'
    | 'vi-VN'
    | 'xh-ZA'
    | 'yi'
    | 'yo'
    | 'yue-Hant-HK'
    | 'zh'
    | 'zh-TW'
    | 'zu-ZA';

  /**
   * Defines maximum number of speakers in the conversation. Applies to `google`
   * engine only.
   */
  transcription_max_speaker_count?: number;

  /**
   * Defines minimum number of speakers in the conversation. Applies to `google`
   * engine only.
   */
  transcription_min_speaker_count?: number;

  /**
   * Enables profanity_filter. Applies to `google` engine only.
   */
  transcription_profanity_filter?: boolean;

  /**
   * Enables speaker diarization. Applies to `google` engine only.
   */
  transcription_speaker_diarization?: boolean;

  /**
   * When set to `trim-silence`, silence will be removed from the beginning and end
   * of the recording.
   */
  trim?: 'trim-silence';
}

export interface ActionStopRecordingParams {
  /**
   * Use this field to add state to every subsequent webhook. It must be a valid
   * Base-64 encoded string.
   */
  client_state?: string;

  /**
   * Use this field to avoid duplicate commands. Telnyx will ignore any command with
   * the same `command_id` for the same `call_control_id`.
   */
  command_id?: string;

  /**
   * Uniquely identifies the resource.
   */
  recording_id?: string;
}

export interface ActionReferParams {
  /**
   * The SIP URI to which the call will be referred to.
   */
  sip_address: string;

  /**
   * Use this field to add state to every subsequent webhook. It must be a valid
   * Base-64 encoded string.
   */
  client_state?: string;

  /**
   * Use this field to avoid execution of duplicate commands. Telnyx will ignore
   * subsequent commands with the same `command_id` as one that has already been
   * executed.
   */
  command_id?: string;

  /**
   * Custom headers to be added to the SIP INVITE.
   */
  custom_headers?: Array<CallsAPI.CustomSipHeader>;

  /**
   * SIP Authentication password used for SIP challenges.
   */
  sip_auth_password?: string;

  /**
   * SIP Authentication username used for SIP challenges.
   */
  sip_auth_username?: string;

  /**
   * SIP headers to be added to the request. Currently only User-to-User header is
   * supported.
   */
  sip_headers?: Array<CallsAPI.SipHeader>;
}

export interface ActionRejectParams {
  /**
   * Cause for call rejection. The cause sets the SIP response the caller receives:
   * `USER_BUSY` sends 486 User Busy, `CALL_REJECTED` sends 603 Decline, `NOT_FOUND`
   * sends 404 Not Found, and `TEMPORARILY_UNAVAILABLE` sends 480 Temporarily
   * Unavailable.
   */
  cause: 'CALL_REJECTED' | 'NOT_FOUND' | 'TEMPORARILY_UNAVAILABLE' | 'USER_BUSY';

  /**
   * Use this field to add state to every subsequent webhook. It must be a valid
   * Base-64 encoded string.
   */
  client_state?: string;

  /**
   * Use this field to avoid duplicate commands. Telnyx will ignore any command with
   * the same `command_id` for the same `call_control_id`.
   */
  command_id?: string;
}

export interface ActionSendDtmfParams {
  /**
   * DTMF digits to send. Valid digits are 0-9, A-D, \*, and #. Pauses can be added
   * using w (0.5s) and W (1s).
   */
  digits: string;

  /**
   * Use this field to add state to every subsequent webhook. It must be a valid
   * Base-64 encoded string.
   */
  client_state?: string;

  /**
   * Use this field to avoid duplicate commands. Telnyx will ignore any command with
   * the same `command_id` for the same `call_control_id`.
   */
  command_id?: string;

  /**
   * Specifies for how many milliseconds each digit will be played in the audio
   * stream. Ranges from 100 to 500ms
   */
  duration_millis?: number;
}

export interface ActionSendSipInfoParams {
  /**
   * Content of the SIP INFO
   */
  body: string;

  /**
   * Content type of the INFO body. Must be MIME type compliant. There is a 1,400
   * bytes limit
   */
  content_type: string;

  /**
   * Use this field to add state to every subsequent webhook. It must be a valid
   * Base-64 encoded string.
   */
  client_state?: string;

  /**
   * Use this field to avoid duplicate commands. Telnyx will ignore any command with
   * the same `command_id` for the same `call_control_id`.
   */
  command_id?: string;
}

export interface ActionStartSiprecParams {
  /**
   * Use this field to add state to every subsequent webhook. It must be a valid
   * Base-64 encoded string.
   */
  client_state?: string;

  /**
   * Name of configured SIPREC connector to be used.
   */
  connector_name?: string;

  /**
   * When set, custom parameters will be added as metadata
   * (recording.session.ExtensionParameters). Otherwise, they’ll be added to sip
   * headers.
   */
  include_metadata_custom_headers?: true | false;

  /**
   * Controls whether to encrypt media sent to your SRS using SRTP and TLS. When set
   * you need to configure SRS port in your connector to 5061.
   */
  secure?: true | false;

  /**
   * Sets `Session-Expires` header to the INVITE. A reinvite is sent every half the
   * value set. Usefull for session keep alive. Minimum value is 90, set to 0 to
   * disable.
   */
  session_timeout_secs?: number;

  /**
   * Specifies SIP transport protocol.
   */
  sip_transport?: 'udp' | 'tcp' | 'tls';

  /**
   * Specifies which track should be sent on siprec session.
   */
  siprec_track?: 'inbound_track' | 'outbound_track' | 'both_tracks';
}

export interface ActionStopSiprecParams {
  /**
   * Use this field to add state to every subsequent webhook. It must be a valid
   * Base-64 encoded string.
   */
  client_state?: string;

  /**
   * Use this field to avoid duplicate commands. Telnyx will ignore any command with
   * the same `command_id` for the same `call_control_id`.
   */
  command_id?: string;
}

export interface ActionSpeakParams {
  /**
   * The text or SSML to be converted into speech. There is a 3,000 character limit.
   */
  payload: string;

  /**
   * Specifies the voice used in speech synthesis.
   *
   * - Define voices using the format `<Provider>.<Model>.<VoiceId>`. Specifying only
   *   the provider will give default values for voice_id and model_id.
   *
   *   **Supported Providers:**
   *
   * - **AWS:** Use `AWS.Polly.<VoiceId>` (e.g., `AWS.Polly.Joanna`). For neural
   *   voices, which provide more realistic, human-like speech, append `-Neural` to
   *   the `VoiceId` (e.g., `AWS.Polly.Joanna-Neural`). Check the
   *   [available voices](https://docs.aws.amazon.com/polly/latest/dg/available-voices.html)
   *   for compatibility.
   * - **Azure:** Use `Azure.<VoiceId>` (e.g., `Azure.en-CA-ClaraNeural`,
   *   `Azure.en-US-BrianMultilingualNeural`,
   *   `Azure.en-US-Ava:DragonHDLatestNeural`). For a complete list of voices, go to
   *   [Azure Voice Gallery](https://speech.microsoft.com/portal/voicegallery). Use
   *   `voice_settings` to configure custom deployments, regions, or API keys.
   * - **ElevenLabs:** Use `ElevenLabs.<ModelId>.<VoiceId>` (e.g.,
   *   `ElevenLabs.eleven_multilingual_v2.21m00Tcm4TlvDq8ikWAM`). The `ModelId` part
   *   is optional. To use ElevenLabs, you must provide your ElevenLabs API key as an
   *   integration identifier secret in
   *   `"voice_settings": {"api_key_ref": "<secret_identifier>"}`. See
   *   [integration secrets documentation](https://developers.telnyx.com/api/secrets-manager/integration-secrets/create-integration-secret)
   *   for details. Check
   *   [available voices](https://elevenlabs.io/docs/api-reference/get-voices).
   * - **Telnyx:** Use `Telnyx.<model_id>.<voice_id>` (e.g., `Telnyx.KokoroTTS.af`).
   *   Use `voice_settings` to configure voice_speed and other synthesis parameters.
   *   `Bayan` provides Arabic (multiple dialects) and English voices (e.g.,
   *   `Telnyx.Bayan.Ahmed`, `Telnyx.Bayan.Amanda`). `Sukhan` provides Urdu voices
   *   (e.g., `Telnyx.Sukhan.urdu-professor`); `voice_speed` is not supported.
   * - **Minimax:** Use `Minimax.<ModelId>.<VoiceId>` (e.g.,
   *   `Minimax.speech-02-hd.Wise_Woman`). Supported models: `speech-02-turbo`,
   *   `speech-02-hd`, `speech-2.6-turbo`, `speech-2.8-turbo`. Use `voice_settings`
   *   to configure speed, volume, pitch, and language_boost.
   * - **Resemble:** Use `Resemble.<ModelId>.<VoiceId>` (e.g.,
   *   `Resemble.Turbo.Aaron_en-US`). Supported models: `Pro`, `Turbo`, `Urdu`.
   *   `<VoiceId>` is a stock voice name or the ID of a Resemble voice clone. Use
   *   `voice_settings` to configure precision, sample_rate, and format.
   * - **Inworld:** Use `Inworld.<ModelId>.<VoiceId>` (e.g., `Inworld.Mini.Loretta`,
   *   `Inworld.Max.Oliver`, `Inworld.TTS2.Loretta`). Supported models: `Mini`,
   *   `Max`, `TTS2`. Use `voice_settings` to configure `delivery_mode` (`STABLE`,
   *   `BALANCED`, `CREATIVE`), supported by `TTS2` only.
   * - **Fish Audio:** Use `FishAudio.<ModelId>.<VoiceId>` (e.g.,
   *   `FishAudio.s2.1-pro.<reference_id>`). Supported models: `s2.1-pro`, `s2-pro`.
   *   `VoiceId` is a Fish Voice-Library reference ID.
   * - **Soniox:** Use `Soniox.<ModelId>.<VoiceId>` (e.g., `Soniox.tts-rt-v2.Emma`).
   *   Supported model: `tts-rt-v2`. Browse the catalog via the
   *   [Voices API](https://developers.telnyx.com/api-reference/text-to-speech-commands/list-available-voices).
   *   Every voice speaks all supported languages; set `language` to the two-letter
   *   ISO 639-1 code of the text, for example `it`. SSML is not supported. Use
   *   `voice_settings` to configure `speed` (0.7 to 1.3) and `reduce_silence`.
   * - **xAI:** Use `xAI.<VoiceId>` (e.g., `xAI.eve`). Available voices: `eve`,
   *   `ara`, `rex`, `sal`, `leo`.
   * - **Humain:** Use `Humain.<VoiceId>` (e.g., `Humain.sara-ar`). Available voices:
   *   `sara-en`, `abdulaziz-en`, `sara-ar`, `abdulaziz-ar`, `nourah-ar`,
   *   `abdullah-ar`. Native Arabic (Saudi dialect) and English voices only — no
   *   `ModelId` segment.
   *
   * For service_level basic, you may define the gender of the speaker (male or
   * female).
   */
  voice: string;

  /**
   * Use this field to add state to every subsequent webhook. It must be a valid
   * Base-64 encoded string.
   */
  client_state?: string;

  /**
   * Use this field to avoid duplicate commands. Telnyx will ignore any command with
   * the same `command_id` for the same `call_control_id`.
   */
  command_id?: string;

  /**
   * The language you want spoken. This parameter is ignored when a `Polly.*` voice
   * is specified.
   */
  language?:
    | 'arb'
    | 'cmn-CN'
    | 'cy-GB'
    | 'da-DK'
    | 'de-DE'
    | 'en-AU'
    | 'en-GB'
    | 'en-GB-WLS'
    | 'en-IN'
    | 'en-US'
    | 'es-ES'
    | 'es-MX'
    | 'es-US'
    | 'fr-CA'
    | 'fr-FR'
    | 'hi-IN'
    | 'is-IS'
    | 'it-IT'
    | 'ja-JP'
    | 'ko-KR'
    | 'nb-NO'
    | 'nl-NL'
    | 'pl-PL'
    | 'pt-BR'
    | 'pt-PT'
    | 'ro-RO'
    | 'ru-RU'
    | 'sv-SE'
    | 'tr-TR';

  /**
   * The number of times to play the audio file. Use `infinity` to loop indefinitely.
   * Defaults to 1.
   */
  loop?: Loopcount;

  /**
   * The type of the provided payload. The payload can either be plain text, or
   * Speech Synthesis Markup Language (SSML).
   */
  payload_type?: 'text' | 'ssml';

  /**
   * This parameter impacts speech quality, language options and payload types. When
   * using `basic`, only the `en-US` language and payload type `text` are allowed.
   */
  service_level?: 'basic' | 'premium';

  /**
   * When specified, it stops the current audio being played. Specify `current` to
   * stop the current audio being played, and to play the next file in the queue.
   * Specify `all` to stop the current audio file being played and to also clear all
   * audio files from the queue.
   */
  stop?: string;

  /**
   * Specifies which legs of the call should receive the spoken audio.
   */
  target_legs?: 'self' | 'opposite' | 'both';

  /**
   * The settings associated with the voice selected
   */
  voice_settings?:
    | ElevenLabsVoiceSettings
    | TelnyxVoiceSettings
    | AwsVoiceSettings
    | Shared.MinimaxVoiceSettings
    | Shared.AzureVoiceSettings
    | Shared.ResembleVoiceSettings
    | Shared.InworldVoiceSettings
    | Shared.XaiVoiceSettings
    | SonioxVoiceSettings;
}

export interface ActionStartStreamingParams {
  /**
   * Use this field to add state to every subsequent webhook. It must be a valid
   * Base-64 encoded string.
   */
  client_state?: string;

  /**
   * Use this field to avoid duplicate commands. Telnyx will ignore any command with
   * the same `command_id` for the same `call_control_id`.
   */
  command_id?: string;

  /**
   * Custom parameters to be sent as part of the WebSocket connection.
   */
  custom_parameters?: Array<ActionStartStreamingParams.CustomParameter>;

  dialogflow_config?: CallsAPI.DialogflowConfig;

  /**
   * Enables Dialogflow for the current call. The default value is false.
   */
  enable_dialogflow?: boolean;

  /**
   * Whether Telnyx reconnects to `stream_url` when the WebSocket connection drops
   * unexpectedly. A reconnect uses the same `stream_url`, including its query
   * string, and the same authentication token. Telnyx currently makes up to 4
   * connection attempts per disconnect, over several seconds. If the connection
   * can't be restored, Telnyx sends a `streaming.failed` webhook and the call
   * continues. When `false`, a disconnect ends the stream; if streaming had already
   * started, Telnyx sends `streaming.stopped` instead of `streaming.failed`. See
   * [Reconnects](https://developers.telnyx.com/docs/voice/programmable-voice/media-streaming#reconnects).
   */
  enable_reconnect?: boolean;

  /**
   * An authentication token to be sent as part of the WebSocket connection. Maximum
   * length is 4000 characters.
   */
  stream_auth_token?: string;

  /**
   * Indicates codec for bidirectional streaming RTP payloads. Used only with
   * stream_bidirectional_mode=rtp. Case sensitive.
   */
  stream_bidirectional_codec?: CallsAPI.StreamBidirectionalCodec;

  /**
   * Configures method of bidirectional streaming (mp3, rtp).
   */
  stream_bidirectional_mode?: CallsAPI.StreamBidirectionalMode;

  /**
   * Audio sampling rate.
   */
  stream_bidirectional_sampling_rate?: CallsAPI.StreamBidirectionalSamplingRate;

  /**
   * Specifies which call legs should receive the bidirectional stream audio.
   */
  stream_bidirectional_target_legs?: CallsAPI.StreamBidirectionalTargetLegs;

  /**
   * Specifies the codec to be used for the streamed audio. When set to 'default' or
   * when transcoding is not possible, the codec from the call will be used.
   */
  stream_codec?: CallsAPI.StreamCodec;

  /**
   * Specifies which track should be streamed.
   */
  stream_track?: 'inbound_track' | 'outbound_track' | 'both_tracks';

  /**
   * The destination WebSocket address where the stream is going to be delivered.
   */
  stream_url?: string;
}

export namespace ActionStartStreamingParams {
  export interface CustomParameter {
    /**
     * The name of the custom parameter.
     */
    name?: string;

    /**
     * The value of the custom parameter.
     */
    value?: string;
  }
}

export interface ActionStopStreamingParams {
  /**
   * Use this field to add state to every subsequent webhook. It must be a valid
   * Base-64 encoded string.
   */
  client_state?: string;

  /**
   * Use this field to avoid duplicate commands. Telnyx will ignore any command with
   * the same `command_id` for the same `call_control_id`.
   */
  command_id?: string;

  /**
   * Identifies the stream. If the `stream_id` is not provided the command stops all
   * streams associated with a given `call_control_id`.
   */
  stream_id?: string;
}

export interface ActionStartNoiseSuppressionParams {
  /**
   * Use this field to add state to every subsequent webhook. It must be a valid
   * Base-64 encoded string.
   */
  client_state?: string;

  /**
   * Use this field to avoid duplicate commands. Telnyx will ignore any command with
   * the same `command_id` for the same `call_control_id`.
   */
  command_id?: string;

  /**
   * The direction of the audio stream to be noise suppressed.
   */
  direction?: 'inbound' | 'outbound' | 'both';

  /**
   * The engine to use for noise suppression. For backward compatibility, engines A,
   * B, C, and D are also supported, but are deprecated: A - Denoiser B -
   * DeepFilterNet C - Krisp D - AiCoustics
   */
  noise_suppression_engine?:
    | 'Denoiser'
    | 'DeepFilterNet'
    | 'Krisp'
    | 'AiCoustics'
    | 'aic_l_quail'
    | 'aic_l_rook'
    | 'aic_s_quail'
    | 'aic_s_rook'
    | 'quail_voice_focus_s'
    | 'quail_voice_focus_xs';

  /**
   * Configuration parameters for noise suppression engines. Different engines
   * support different parameters.
   */
  noise_suppression_engine_config?: ActionStartNoiseSuppressionParams.NoiseSuppressionEngineConfig;
}

export namespace ActionStartNoiseSuppressionParams {
  /**
   * Configuration parameters for noise suppression engines. Different engines
   * support different parameters.
   */
  export interface NoiseSuppressionEngineConfig {
    /**
     * The attenuation limit for noise suppression (0-100). Only applicable for
     * DeepFilterNet.
     */
    attenuation_limit?: number;

    /**
     * Enhancement intensity (0.0-1.0). Only applicable for AiCoustics.
     */
    enhancement_level?: number;

    /**
     * AiCoustics model family. 'sparrow' optimized for human-to-human calls, 'quail'
     * optimized for Voice AI/STT. Only applicable for AiCoustics.
     */
    family?: 'sparrow' | 'quail';

    /**
     * Processing mode. Only applicable for DeepFilterNet.
     */
    mode?: 'standard' | 'advanced';

    /**
     * The Krisp model to use. Only applicable for Krisp.
     */
    model?:
      | 'krisp-viva-tel-v2.kef'
      | 'krisp-viva-tel-lite-v1.kef'
      | 'krisp-viva-pro-v1.kef'
      | 'krisp-viva-ss-v1.kef';

    /**
     * AiCoustics model size. 's' and 'l' work with both families. 'xs' and 'xxs' are
     * sparrow-only. 'vf_l' and 'vf_1_1_l' are quail-only. Only applicable for
     * AiCoustics.
     */
    size?: 's' | 'l' | 'xs' | 'xxs' | 'vf_l' | 'vf_1_1_l';

    /**
     * Suppression level (0.0-100.0). Only applicable for Krisp.
     */
    suppression_level?: number;

    /**
     * Voice gain multiplier (0.1-4.0). Only applicable for AiCoustics.
     */
    voice_gain?: number;
  }
}

export interface ActionStopNoiseSuppressionParams {
  /**
   * Use this field to add state to every subsequent webhook. It must be a valid
   * Base-64 encoded string.
   */
  client_state?: string;

  /**
   * Use this field to avoid duplicate commands. Telnyx will ignore any command with
   * the same `command_id` for the same `call_control_id`.
   */
  command_id?: string;
}

export interface ActionSwitchSupervisorRoleParams {
  /**
   * The supervisor role to switch to. 'barge' allows speaking to both parties,
   * 'whisper' allows speaking to caller only, 'monitor' allows listening only.
   */
  role: 'barge' | 'whisper' | 'monitor';
}

export interface ActionStartTranscriptionParams {
  /**
   * Use this field to add state to every subsequent webhook. It must be a valid
   * Base-64 encoded string.
   */
  client_state?: string;

  /**
   * Use this field to avoid duplicate commands. Telnyx will ignore any command with
   * the same `command_id` for the same `call_control_id`.
   */
  command_id?: string;

  /**
   * Engine to use for speech recognition. Legacy values `A` - `Google`, `B` -
   * `Telnyx` are supported for backward compatibility. Any other name is the unique
   * name of a community-registered STT engine, called with the key in
   * `transcription_engine_config.api_key_ref` — see
   * [Community STT engines](/docs/voice/stt/community-engines).
   */
  transcription_engine?:
    | 'Google'
    | 'Telnyx'
    | 'Deepgram'
    | 'Azure'
    | 'xAI'
    | 'AssemblyAI'
    | 'Speechmatics'
    | 'Soniox'
    | 'Parakeet'
    | 'Humain'
    | 'Reson8'
    | 'Cohere'
    | 'A'
    | 'B'
    | (string & {});

  /**
   * Engine-specific settings. For a built-in engine, the object matching
   * `transcription_engine`. For a community engine, its settings: the required
   * `api_key_ref`, and an optional `transcription_model`, `language` and
   * `interim_results`.
   */
  transcription_engine_config?:
    | TranscriptionEngineGoogleConfig
    | TranscriptionEngineTelnyxConfig
    | DeepgramNova2Config
    | ActionStartTranscriptionParams.DeepgramNova2SpecialtyConfig
    | DeepgramNova3Config
    | ActionStartTranscriptionParams.DeepgramNova3MedicalConfig
    | ActionStartTranscriptionParams.DeepgramFluxConfig
    | ActionStartTranscriptionParams.DeepgramFluxMultiConfig
    | TranscriptionEngineAzureConfig
    | TranscriptionEngineXaiConfig
    | TranscriptionEngineAssemblyaiConfig
    | TranscriptionEngineSpeechmaticsConfig
    | TranscriptionEngineSonioxConfig
    | TranscriptionEngineParakeetConfig
    | TranscriptionEngineHumainConfig
    | TranscriptionEngineReson8Config
    | TranscriptionEngineCohereConfig
    | TranscriptionEngineAConfig
    | TranscriptionEngineBConfig
    | ActionStartTranscriptionParams.TranscriptionEngineCommunityConfig;

  /**
   * Indicates which leg of the call will be transcribed. Use `inbound` for the leg
   * that requested the transcription, `outbound` for the other leg, and `both` for
   * both legs of the call. Will default to `inbound`.
   */
  transcription_tracks?: string;
}

export namespace ActionStartTranscriptionParams {
  /**
   * Deepgram Nova-2 specialty models: `deepgram/nova-2-medical` (medical vocabulary)
   * and `deepgram/nova-2-phonecall` (low-bandwidth phone audio). English only.
   */
  export interface DeepgramNova2SpecialtyConfig {
    transcription_engine: 'Deepgram';

    transcription_model: 'deepgram/nova-2-medical' | 'deepgram/nova-2-phonecall';

    /**
     * Nova-2 keyword biasing without intensifiers. Up to 100 terms to bias recognition
     * toward. For weighted biasing, use `keywords_boosting` instead. Supported on
     * Nova-2 models only (`deepgram/nova-2`, `deepgram/nova-2-medical`,
     * `deepgram/nova-2-phonecall`); use `keyterms` on Nova-3 and Flux.
     */
    hints?: Array<string>;

    /**
     * Whether to send also interim results. If set to false, only final results will
     * be sent.
     */
    interim_results?: boolean;

    /**
     * Keywords and their respective intensifiers (boosting values) to improve
     * transcription accuracy for specific words or phrases. The intensifier should be
     * a numeric value. Example: `{"snuffleupagus": 5, "systrom": 2, "krieger": 1}`.
     */
    keywords_boosting?: { [key: string]: number };

    /**
     * Language to transcribe. Deepgram's medical and phonecall models support English
     * only.
     */
    language?: ActionsAPI.DeepgramEnglishTranscriptionLanguage;

    /**
     * Enable Deepgram's smart formatting (capitalization, punctuation, and digit
     * normalization). Note: Telnyx defaults this to `true`, overriding Deepgram's
     * underlying default of `false` — omit the field to get a smart-formatted
     * transcript, or set it to `false` to receive the raw lowercase transcript without
     * punctuation.
     */
    smart_format?: boolean;

    /**
     * Number of milliseconds of silence to consider an utterance ended. Ranges from 0
     * to 5000 ms.
     */
    utterance_end_ms?: number;
  }

  /**
   * Deepgram Nova-3 medical model, tuned for medical vocabulary. English only.
   */
  export interface DeepgramNova3MedicalConfig {
    transcription_engine: 'Deepgram';

    transcription_model: 'deepgram/nova-3-medical';

    /**
     * Whether to send also interim results. If set to false, only final results will
     * be sent.
     */
    interim_results?: boolean;

    /**
     * Keyterm prompting. Up to 100 domain-specific terms or brand names to bias
     * recognition toward. Supported on Nova-3 and Flux models (`deepgram/nova-3`,
     * `deepgram/nova-3-medical`, `deepgram/flux`, `deepgram/flux-multi`); use `hints`
     * on Nova-2.
     */
    keyterms?: Array<string>;

    /**
     * Keywords and their respective intensifiers (boosting values) to improve
     * transcription accuracy for specific words or phrases. The intensifier should be
     * a numeric value. Example: `{"snuffleupagus": 5, "systrom": 2, "krieger": 1}`.
     */
    keywords_boosting?: { [key: string]: number };

    /**
     * Language to transcribe. Deepgram's medical and phonecall models support English
     * only.
     */
    language?: ActionsAPI.DeepgramEnglishTranscriptionLanguage;

    /**
     * Enable Deepgram's smart formatting (capitalization, punctuation, and digit
     * normalization). Note: Telnyx defaults this to `true`, overriding Deepgram's
     * underlying default of `false` — omit the field to get a smart-formatted
     * transcript, or set it to `false` to receive the raw lowercase transcript without
     * punctuation.
     */
    smart_format?: boolean;

    /**
     * Number of milliseconds of silence to consider an utterance ended. Ranges from 0
     * to 5000 ms.
     */
    utterance_end_ms?: number;
  }

  /**
   * Deepgram Flux (English), a conversational speech recognition model with built-in
   * end-of-turn detection. `smart_format`, `utterance_end_ms`, `hints` and
   * `keywords_boosting` do not apply to Flux.
   */
  export interface DeepgramFluxConfig {
    transcription_engine: 'Deepgram';

    transcription_model: 'deepgram/flux';

    /**
     * Whether to send also interim results. If set to false, only final results will
     * be sent.
     */
    interim_results?: boolean;

    /**
     * Keyterm prompting. Up to 100 domain-specific terms or brand names to bias
     * recognition toward. Supported on Nova-3 and Flux models (`deepgram/nova-3`,
     * `deepgram/nova-3-medical`, `deepgram/flux`, `deepgram/flux-multi`); use `hints`
     * on Nova-2.
     */
    keyterms?: Array<string>;

    /**
     * Language to transcribe. `deepgram/flux` supports English only.
     */
    language?: 'en';
  }

  /**
   * Deepgram Flux multilingual, a conversational speech recognition model with
   * built-in end-of-turn detection. `smart_format`, `utterance_end_ms`, `hints` and
   * `keywords_boosting` do not apply to Flux.
   */
  export interface DeepgramFluxMultiConfig {
    transcription_engine: 'Deepgram';

    transcription_model: 'deepgram/flux-multi';

    /**
     * Whether to send also interim results. If set to false, only final results will
     * be sent.
     */
    interim_results?: boolean;

    /**
     * Keyterm prompting. Up to 100 domain-specific terms or brand names to bias
     * recognition toward. Supported on Nova-3 and Flux models (`deepgram/nova-3`,
     * `deepgram/nova-3-medical`, `deepgram/flux`, `deepgram/flux-multi`); use `hints`
     * on Nova-2.
     */
    keyterms?: Array<string>;

    /**
     * Language to transcribe. Flux-multi uses the language as a hint; `auto` lets Flux
     * detect the language.
     */
    language?: 'en' | 'es' | 'fr' | 'de' | 'hi' | 'ru' | 'pt' | 'ja' | 'it' | 'nl' | 'auto';
  }

  /**
   * Settings for a community STT engine, used with the engine's name in
   * `transcription_engine` (any name that is not a built-in engine). See
   * [Community STT engines](/docs/voice/stt/community-engines).
   */
  export interface TranscriptionEngineCommunityConfig {
    /**
     * The identifier of the
     * [integration secret](/api-reference/integration-secrets/create-a-secret) in your
     * organization that holds the key the engine expects. The engine is called with
     * your own key: Telnyx holds none for it.
     */
    api_key_ref: string;

    /**
     * Whether to send interim (non-final) transcription results in addition to final
     * ones.
     */
    interim_results?: boolean;

    /**
     * The language of the audio to be transcribed. Unlike the built-in engines, this
     * isn't checked against a fixed list: it is passed through to the registered
     * engine, which accepts the languages its selected model lists. `auto` resolves to
     * that model's language when it lists only one.
     */
    language?: string;

    /**
     * One of the community engine's own models, as listed in its `models`. Without it,
     * the engine's default model is used.
     */
    transcription_model?: string;
  }
}

export interface ActionStopTranscriptionParams {
  /**
   * Use this field to add state to every subsequent webhook. It must be a valid
   * Base-64 encoded string.
   */
  client_state?: string;

  /**
   * Use this field to avoid duplicate commands. Telnyx will ignore any command with
   * the same `command_id` for the same `call_control_id`.
   */
  command_id?: string;
}

export interface ActionTransferParams {
  /**
   * The DID or SIP URI to dial out to. For SIP URI destinations, append
   * `;secure=true` or `;secure=srtp` to enable SRTP media encryption for that
   * endpoint, or `;secure=dtls` to enable DTLS media encryption for that endpoint.
   * If `media_encryption` is set to `SRTP` or `DTLS`, it takes precedence over any
   * per-endpoint `secure` URI parameter. You may also append a comma followed by
   * DTMF digits (e.g. `+18004247767,200`) to play those digits as DTMF once the
   * transfer destination answers — equivalent to setting `send_digits_on_answer`
   * separately. If both are present, the explicit `send_digits_on_answer` parameter
   * takes precedence.
   */
  to: string;

  /**
   * Enables Answering Machine Detection. When a call is answered, Telnyx runs
   * real-time detection to determine if it was picked up by a human or a machine and
   * sends an `call.machine.detection.ended` webhook with the analysis result. If
   * 'greeting_end' or 'detect_words' is used and a 'machine' is detected, you will
   * receive another 'call.machine.greeting.ended' webhook when the answering machine
   * greeting ends with a beep or silence. If `detect_beep` is used, you will only
   * receive 'call.machine.greeting.ended' if a beep is detected. If
   * `answering_machine_detection` is set to `premium_ios_call_screening_detection`,
   * Premium AMD runs with iOS Call Screening support: after an initial `machine`
   * result, Telnyx listens for the iOS call-screening prompt to end or for an Apple
   * Call Screening tone, sends `call.machine.premium.greeting.ended` with
   * `result=prompt_ended` or `call.machine.premium.call_screening.detected` with
   * `result=screening` respectively. When the Apple Call Screening tone is detected,
   * Premium AMD is restarted on the screened call and a
   * `call.machine.premium.detection.ended` webhook with the post-screening
   * classification follows.
   */
  answering_machine_detection?:
    | 'premium'
    | 'premium_ios_call_screening_detection'
    | 'detect'
    | 'detect_beep'
    | 'detect_words'
    | 'greeting_end'
    | 'disabled';

  /**
   * Optional configuration parameters to modify 'answering_machine_detection'
   * performance. Only `total_analysis_time_millis` and `greeting_duration_millis`
   * parameters are applicable when `premium` is selected as
   * answering_machine_detection. `prompt_end_timeout_millis` is additionally
   * applicable when `premium_ios_call_screening_detection` is selected.
   */
  answering_machine_detection_config?: ActionTransferParams.AnsweringMachineDetectionConfig;

  /**
   * The URL of a file to be played back when the transfer destination answers before
   * bridging the call. The URL can point to either a WAV or MP3 file. media_name and
   * audio_url cannot be used together in one request.
   */
  audio_url?: string;

  /**
   * Use this field to add state to every subsequent webhook. It must be a valid
   * Base-64 encoded string.
   */
  client_state?: string;

  /**
   * Use this field to avoid duplicate commands. Telnyx will ignore any command with
   * the same `command_id` for the same `call_control_id`.
   */
  command_id?: string;

  /**
   * Custom headers to be added to the SIP INVITE.
   */
  custom_headers?: Array<CallsAPI.CustomSipHeader>;

  /**
   * The `to` number of an active inbound call, in +E164 format. Telnyx checks
   * whether there is currently an active inbound call where `to` matches this
   * `diversion` value and `from` matches the `from` number supplied for this
   * request. If such a call exists, the `from` number is treated as verified (since
   * it is already on an active inbound call to you) and can be used as the caller id
   * for this outbound call.
   */
  diversion?: string;

  /**
   * If set to false, early media will not be passed to the originating leg.
   */
  early_media?: boolean;

  /**
   * The `from` number to be used as the caller id presented to the destination (`to`
   * number). The number should be in +E164 format. This attribute will default to
   * the `to` number of the original call if omitted.
   */
  from?: string;

  /**
   * The `from_display_name` string to be used as the caller id name (SIP From
   * Display Name) presented to the destination (`to` number). The string should have
   * a maximum of 128 characters, containing only letters, numbers, spaces, and
   * -\_~!.+ special characters. If ommited, the display name will be the same as the
   * number in the `from` field.
   */
  from_display_name?: string;

  /**
   * Defines whether media should be encrypted on the new call leg. For SIP URI
   * destinations, media encryption can also be requested per endpoint with the
   * `secure` URI parameter: `;secure=true` or `;secure=srtp` enables SRTP, and
   * `;secure=dtls` enables DTLS. This parameter, when set to `SRTP` or `DTLS`, takes
   * precedence over the per-endpoint `secure` value.
   */
  media_encryption?: 'disabled' | 'SRTP' | 'DTLS';

  /**
   * The media_name of a file to be played back when the transfer destination answers
   * before bridging the call. The media_name must point to a file previously
   * uploaded to api.telnyx.com/v2/media by the same user/organization. The file must
   * either be a WAV or MP3 file.
   */
  media_name?: string;

  /**
   * When enabled, DTMF tones are not passed to the call participant. The webhooks
   * containing the DTMF information will be sent.
   */
  mute_dtmf?: 'none' | 'both' | 'self' | 'opposite';

  /**
   * Specifies behavior after the bridge ends (i.e. the opposite leg either hangs up
   * or is transferred). If supplied with the value `self`, the current leg will be
   * parked after unbridge. If not set, the default behavior is to hang up the leg.
   */
  park_after_unbridge?: string;

  /**
   * The list of comma-separated codecs in order of preference to be used during the
   * call. The codecs supported are `G722`, `PCMU`, `PCMA`, `G729`, `OPUS`, `VP8`,
   * `H264`, `AMR-WB`.
   */
  preferred_codecs?: string;

  /**
   * Indicates the privacy level to be used for the call. When set to `id`, caller ID
   * information (name and number) will be hidden from the called party. When set to
   * `none` or omitted, caller ID will be shown normally.
   */
  privacy?: 'id' | 'none';

  /**
   * Start recording automatically after an event. Disabled by default.
   */
  record?: 'record-from-answer';

  /**
   * Defines which channel should be recorded ('single' or 'dual') when `record` is
   * specified.
   */
  record_channels?: 'single' | 'dual';

  /**
   * The custom recording file name to be used instead of the default `call_leg_id`.
   * Telnyx will still add a Unix timestamp suffix.
   */
  record_custom_file_name?: string;

  /**
   * Defines the format of the recording ('wav' or 'mp3') when `record` is specified.
   */
  record_format?: 'wav' | 'mp3';

  /**
   * Defines the maximum length for the recording in seconds when `record` is
   * specified. The minimum value is 0. The maximum value is 43200. The default value
   * is 0 (infinite).
   */
  record_max_length?: number;

  /**
   * Applies to the recording started with `record`. Silences spoken details of the
   * given kinds in the recording: `pci` (card number, expiry date, security code),
   * `pii` (personal details such as names, phone numbers, addresses and other
   * identifying numbers) and `phi` (health details such as medications, doses and
   * conditions). Redaction works on English speech only. Redacted recordings are
   * charged at the Deepgram speech-to-text rate.
   */
  record_redaction?: Array<'pci' | 'pii' | 'phi'>;

  /**
   * The number of seconds that Telnyx will wait for the recording to be stopped if
   * silence is detected when `record` is specified. The timer only starts when the
   * speech is detected. Please note that call transcription is used to detect
   * silence and the related charge will be applied. The minimum value is 0. The
   * default value is 0 (infinite).
   */
  record_timeout_secs?: number;

  /**
   * The audio track to be recorded. Can be either `both`, `inbound` or `outbound`.
   * If only single track is specified (`inbound`, `outbound`), `channels`
   * configuration is ignored and it will be recorded as mono (single channel).
   */
  record_track?: 'both' | 'inbound' | 'outbound';

  /**
   * When set to `trim-silence`, silence will be removed from the beginning and end
   * of the recording.
   */
  record_trim?: 'trim-silence';

  /**
   * When set to true, routes the call directly to the mobile device associated with
   * the destination Telnyx Mobile number, bypassing Inbound Calls Interception
   * configured in the Telnyx Portal under Mobile Numbers → select the number → Voice
   * → Call Interception. Use this when transferring an intercepted call to the
   * mobile device to prevent the call from being intercepted again. Defaults to
   * false.
   */
  route_to_mobile?: boolean;

  /**
   * DTMF digits to send automatically after the transfer destination answers. Useful
   * for reaching an extension behind an IVR (e.g. `"200"` to dial extension 200 once
   * the called party picks up). Allowed characters: `0-9`, `A-D`, `w` (0.5s pause),
   * `W` (1s pause), `*`, `#`. Maximum 64 characters. When omitted, no automatic DTMF
   * is sent. May also be supplied inline by appending `,<digits>` to `to` (e.g.
   * `to=+18004247767,200`); if both forms are present, this explicit field takes
   * precedence.
   */
  send_digits_on_answer?: string;

  /**
   * SIP Authentication password used for SIP challenges.
   */
  sip_auth_password?: string;

  /**
   * SIP Authentication username used for SIP challenges.
   */
  sip_auth_username?: string;

  /**
   * SIP headers to be added to the SIP INVITE. Currently only User-to-User header is
   * supported.
   */
  sip_headers?: Array<CallsAPI.SipHeader>;

  /**
   * Defines the SIP region to be used for the call.
   */
  sip_region?: 'US' | 'Europe' | 'Canada' | 'Australia' | 'Middle East';

  /**
   * Defines SIP transport protocol to be used on the call.
   */
  sip_transport_protocol?: 'UDP' | 'TCP' | 'TLS';

  /**
   * Use this field to modify sound effects, for example adjust the pitch.
   */
  sound_modifications?: CallsAPI.SoundModifications;

  /**
   * Use this field to add state to every subsequent webhook for the new leg. It must
   * be a valid Base-64 encoded string.
   */
  target_leg_client_state?: string;

  /**
   * Sets the maximum duration of a Call Control Leg in seconds. If the time limit is
   * reached, the call will hangup and a `call.hangup` webhook with a `hangup_cause`
   * of `time_limit` will be sent. For example, by setting a time limit of 120
   * seconds, a Call Leg will be automatically terminated two minutes after being
   * answered. The default time limit is 14400 seconds or 4 hours and this is also
   * the maximum allowed call length.
   */
  time_limit_secs?: number;

  /**
   * The number of seconds that Telnyx will wait for the call to be answered by the
   * destination to which it is being transferred. If the timeout is reached before
   * an answer is received, the call will hangup and a `call.hangup` webhook with a
   * `hangup_cause` of `timeout` will be sent. Minimum value is 5 seconds. Maximum
   * value is 600 seconds.
   */
  timeout_secs?: number;

  /**
   * A map of event types to retry policies. Each retry policy contains an array of
   * `retries_ms` specifying the delays between retry attempts in milliseconds.
   * Maximum 5 retries, total delay cannot exceed 60 seconds.
   */
  webhook_retries_policies?: { [key: string]: ActionTransferParams.WebhookRetriesPolicies };

  /**
   * Use this field to override the URL for which Telnyx will send subsequent
   * webhooks to for this call.
   */
  webhook_url?: string;

  /**
   * HTTP request type used for `webhook_url`.
   */
  webhook_url_method?: 'POST' | 'GET';

  /**
   * A map of event types to arrays of webhook URLs. When an event of the specified
   * type occurs, the webhook URLs associated with that event type will be called
   * instead of `webhook_url`. Events not mapped here will use the default
   * `webhook_url`.
   */
  webhook_urls?: { [key: string]: Array<string> };

  /**
   * HTTP request method to invoke `webhook_urls`.
   */
  webhook_urls_method?: 'POST' | 'GET';
}

export namespace ActionTransferParams {
  /**
   * Optional configuration parameters to modify 'answering_machine_detection'
   * performance. Only `total_analysis_time_millis` and `greeting_duration_millis`
   * parameters are applicable when `premium` is selected as
   * answering_machine_detection. `prompt_end_timeout_millis` is additionally
   * applicable when `premium_ios_call_screening_detection` is selected.
   */
  export interface AnsweringMachineDetectionConfig {
    /**
     * Silence duration threshold after a greeting message or voice for it be
     * considered human.
     */
    after_greeting_silence_millis?: number;

    /**
     * Selects which detectors must validate a beep. `both` requires the amplitude and
     * frequency detectors to agree. `freq_only` uses the frequency detector alone, for
     * beeps whose volume is too unsteady for the default profile.
     */
    beep_detection_profile?: 'both' | 'freq_only';

    /**
     * Highest frequency, in Hz, that a tone can reach and still be treated as a beep.
     * Only used when beep detection is active.
     */
    beep_max_frequency_hz?: number;

    /**
     * Lowest frequency, in Hz, that a tone must reach to be treated as a beep. Raising
     * it above 480 excludes North American ringback (440 + 480 Hz), which can
     * otherwise be reported as a beep when the `freq_only` profile is in use. Only
     * used when beep detection is active.
     */
    beep_min_frequency_hz?: number;

    /**
     * Shortest tone, in milliseconds, that can be treated as a beep. Raising it
     * rejects brief tones such as call-progress blips. Only used when beep detection
     * is active.
     */
    beep_min_tone_duration_millis?: number;

    /**
     * When enabled, a candidate beep must pass an additional spectral check before it
     * is reported. Only used when beep detection is active.
     */
    beep_spectral_confirmation?: boolean;

    /**
     * Minimum spectral purity, from 0 to 1, for a tone to be treated as a beep.
     * Raising it rejects mixed tones such as ringback, which combines two frequencies.
     * Only used when beep detection is active.
     */
    beep_spectral_min_purity?: number;

    /**
     * When enabled, the fax CNG tone is rejected rather than reported as a beep. Only
     * used when beep detection is active.
     */
    beep_spectral_reject_fax_cng?: boolean;

    /**
     * Length of the spectral confirmation window, in milliseconds. Only used when beep
     * detection is active.
     */
    beep_spectral_window_millis?: number;

    /**
     * Maximum threshold for silence between words.
     */
    between_words_silence_millis?: number;

    /**
     * Maximum threshold of a human greeting. If greeting longer than this value,
     * considered machine.
     */
    greeting_duration_millis?: number;

    /**
     * If machine already detected, maximum threshold for silence between words. If
     * exceeded, the greeting is considered ended.
     */
    greeting_silence_duration_millis?: number;

    /**
     * If machine already detected, maximum timeout threshold to determine the end of
     * the machine greeting.
     */
    greeting_total_analysis_time_millis?: number;

    /**
     * If initial silence duration is greater than this value, consider it a machine.
     */
    initial_silence_millis?: number;

    /**
     * If number of detected words is greater than this value, consder it a machine.
     */
    maximum_number_of_words?: number;

    /**
     * If a single word lasts longer than this threshold, consider it a machine.
     */
    maximum_word_length_millis?: number;

    /**
     * Maximum time Telnyx waits, in milliseconds, for the iOS call-screening prompt to
     * end after Premium AMD initially detects a `machine`. Used when
     * `answering_machine_detection` is `premium_ios_call_screening_detection`.
     * Defaults to 5000 milliseconds.
     */
    prompt_end_timeout_millis?: number;

    /**
     * Minimum noise threshold for any analysis.
     */
    silence_threshold?: number;

    /**
     * Maximum timeout threshold for overall detection.
     */
    total_analysis_time_millis?: number;
  }

  export interface WebhookRetriesPolicies {
    /**
     * Array of delays in milliseconds between retry attempts. Total sum cannot exceed
     * 60000ms.
     */
    retries_ms?: Array<number>;
  }
}

export interface ActionAddAIAssistantMessagesParams {
  /**
   * Use this field to add state to every subsequent webhook. It must be a valid
   * Base-64 encoded string.
   */
  client_state?: string;

  /**
   * Use this field to avoid duplicate commands. Telnyx will ignore any command with
   * the same `command_id` for the same `call_control_id`.
   */
  command_id?: string;

  /**
   * The messages to add to the conversation.
   */
  messages?: Array<UserMessage | AssistantMessage | ToolMessage | SystemMessage | DeveloperMessage>;

  /**
   * When `true`, the injected messages immediately trigger an assistant
   * response/turn instead of waiting for the next natural turn or idle timeout. This
   * may interrupt a user who is still speaking. How the turn starts depends on the
   * last message in `messages`: if it is a `user` message, the assistant responds to
   * that message as if the caller had said it, whether or not `trigger_response` is
   * set. Any other last role (`system`, `developer`, `assistant`, `tool`) starts a
   * turn with no new user input, as after a long silence. When `trigger_response` is
   * not set, a payload that does not end in a `user` message is context only and
   * does not start a turn. GPT Live models (`openai/gpt-live-*`) do not support a
   * forced mid-session turn: injected `system`, `developer`, and `assistant` content
   * is appended to the Live session's instructions and the model brings it into its
   * next turn on its own; an injected `tool` record is not forwarded to the Live
   * session, so it stays context only and never reaches the Live model. Any of
   * `user`, `system`, `developer`, or `assistant` is the supported way to get
   * content into the Live session.
   */
  trigger_response?: boolean;
}

export interface ActionJoinAIAssistantParams {
  /**
   * The ID of the AI assistant conversation to join.
   */
  conversation_id: string;

  participant: AIAssistantJoinParticipant;

  /**
   * Use this field to add state to every subsequent webhook. It must be a valid
   * Base-64 encoded string.
   */
  client_state?: string;

  /**
   * Use this field to avoid duplicate commands. Telnyx will ignore any command with
   * the same `command_id` for the same `call_control_id`.
   */
  command_id?: string;
}

export interface ActionStartConversationRelayParams {
  /**
   * Custom parameters for the Conversation Relay session. Pass key-value data as
   * `assistant.dynamic_variables` to make it available to the relay session.
   */
  assistant?: ActionStartConversationRelayParams.Assistant;

  /**
   * Use this field to add state to subsequent webhooks. It must be a valid Base-64
   * encoded string.
   */
  client_state?: string;

  /**
   * Use this field to avoid duplicate commands. Telnyx will ignore any command with
   * the same `command_id` for the same `call_control_id`.
   */
  command_id?: string;

  /**
   * Enable DTMF detection for the relay session.
   */
  conversation_relay_dtmf_detection?: boolean;

  /**
   * Conversation Relay connection settings. This object can provide `url`,
   * `dtmf_detection`, `interruptible`, `interruptible_greeting`, and `languages`.
   * Top-level aliases override nested values when both are present.
   */
  conversation_relay_settings?: ActionStartConversationRelayParams.ConversationRelaySettings;

  /**
   * WebSocket URL for your Conversation Relay server. Must start with `ws://` or
   * `wss://`.
   */
  conversation_relay_url?: string;

  /**
   * Custom key-value parameters forwarded to the relay session as
   * `assistant.dynamic_variables`. If `assistant.dynamic_variables` is also present,
   * these values are merged in.
   */
  custom_parameters?: { [key: string]: unknown };

  /**
   * Public alias for `conversation_relay_dtmf_detection`. If both are present, this
   * value wins.
   */
  dtmf_detection?: boolean;

  /**
   * An opt-in array of outbound WebSocket message streams to subscribe to.
   * Recognized values are `speaker-events` (sends `agentSpeaking` and
   * `clientSpeaking` messages) and `tokens-played` (sends `tokensPlayed` messages
   * carrying the text just played over text-to-speech). When omitted, none of these
   * messages are sent. Unrecognized values are accepted and ignored. (The TeXML
   * `<ConversationRelay events="...">` attribute accepts the equivalent
   * space-separated string, which is normalized to this array.)
   */
  events?: Array<string>;

  /**
   * Text played when the relay session starts.
   */
  greeting?: string;

  /**
   * Controls when caller input can interrupt assistant speech. `any` allows speech
   * or DTMF interruptions; `none` disables interruptions; `speech` allows speech
   * only; `dtmf` allows DTMF only.
   */
  interruptible?: ConversationRelayInterruptible;

  /**
   * Controls when caller input can interrupt assistant speech. `any` allows speech
   * or DTMF interruptions; `none` disables interruptions; `speech` allows speech
   * only; `dtmf` allows DTMF only.
   */
  interruptible_greeting?: ConversationRelayInterruptible;

  /**
   * Settings for handling caller interruptions during Conversation Relay speech.
   */
  interruption_settings?: CallsAPI.ConversationRelayInterruptionSettings;

  /**
   * Default language for the relay session. This value is used for both
   * text-to-speech and speech recognition.
   */
  language?: string;

  /**
   * Per-language TTS and transcription settings.
   */
  languages?: Array<CallsAPI.ConversationRelayLanguage>;

  /**
   * Structured voice provider. Must be supplied together with `structured_provider`.
   */
  provider?: string;

  /**
   * Provider-specific structured voice settings. Must be supplied together with
   * `provider`; Telnyx sends the value as the nested provider configuration for
   * Conversation Relay.
   */
  structured_provider?: { [key: string]: unknown };

  /**
   * @deprecated Use transcription_engine and transcription_engine_config instead.
   */
  transcription?: { [key: string]: unknown };

  /**
   * Engine to use for speech recognition. Legacy values `A` - `Google`, `B` -
   * `Telnyx` are supported for backward compatibility. For Conversation Relay, use
   * this field with `transcription_engine_config`; the `transcription` object is not
   * supported. Any other name is the unique name of a community-registered STT
   * engine: its key goes in `transcription_engine_config.api_key_ref` and its model,
   * if any, in `transcription_engine_config.transcription_model` — see
   * [Community STT engines](/docs/voice/stt/community-engines).
   */
  transcription_engine?:
    | 'Google'
    | 'Telnyx'
    | 'Deepgram'
    | 'Azure'
    | 'xAI'
    | 'AssemblyAI'
    | 'Speechmatics'
    | 'Soniox'
    | 'A'
    | 'B'
    | (string & {});

  /**
   * Engine-specific transcription settings for Conversation Relay. This accepts the
   * same provider-specific options used by the Call Transcription Start command,
   * such as `transcription_model`, without requiring the engine discriminator to be
   * repeated inside this object. With Deepgram Flux (`deepgram/flux`),
   * `interim_results`, `eot_threshold` and `eager_eot_threshold` control the interim
   * prompts and the `eagerEndOfTurn` and `turnResumed` frames sent to your WebSocket
   * server.
   */
  transcription_engine_config?: ConversationRelayTranscriptionEngineConfig;

  /**
   * Text-to-speech provider. If omitted, Telnyx derives it from `voice` or
   * `provider`.
   */
  tts_provider?: string;

  /**
   * Public alias for `conversation_relay_url`. Must start with `ws://` or `wss://`.
   * If both are present, this value wins.
   */
  url?: string;

  /**
   * The voice to be used by the voice assistant. Currently we support ElevenLabs,
   * Telnyx and AWS voices.
   *
   * **Supported Providers:**
   *
   * - **AWS:** Use `AWS.Polly.<VoiceId>` (e.g., `AWS.Polly.Joanna`). For neural
   *   voices, which provide more realistic, human-like speech, append `-Neural` to
   *   the `VoiceId` (e.g., `AWS.Polly.Joanna-Neural`). Check the
   *   [available voices](https://docs.aws.amazon.com/polly/latest/dg/available-voices.html)
   *   for compatibility.
   * - **Azure:** Use `Azure.<VoiceId>` (e.g., `Azure.en-CA-ClaraNeural`,
   *   `Azure.en-CA-LiamNeural`, `Azure.en-US-BrianMultilingualNeural`,
   *   `Azure.en-US-Ava:DragonHDLatestNeural`). For a complete list of voices, go to
   *   [Azure Voice Gallery](https://speech.microsoft.com/portal/voicegallery).
   * - **ElevenLabs:** Use `ElevenLabs.<ModelId>.<VoiceId>` (e.g.,
   *   `ElevenLabs.BaseModel.John`). The `ModelId` part is optional. To use
   *   ElevenLabs, you must provide your ElevenLabs API key as an integration secret
   *   under `"voice_settings": {"api_key_ref": "<secret_id>"}`. See
   *   [integration secrets documentation](https://developers.telnyx.com/api/secrets-manager/integration-secrets/create-integration-secret)
   *   for details. Check
   *   [available voices](https://elevenlabs.io/docs/api-reference/get-voices).
   * - **Telnyx:** Use `Telnyx.<model_id>.<voice_id>`
   * - **Inworld:** Use `Inworld.<ModelId>.<VoiceId>` (e.g., `Inworld.Mini.Loretta`,
   *   `Inworld.Max.Oliver`, `Inworld.TTS2.Loretta`). Supported models: `Mini`,
   *   `Max`, `TTS2`.
   * - **Fish Audio:** Use `FishAudio.<ModelId>.<VoiceId>` (e.g.,
   *   `FishAudio.s2.1-pro.<reference_id>`). Supported models: `s2.1-pro`, `s2-pro`.
   *   `VoiceId` is a Fish Voice-Library reference ID.
   * - **Soniox:** Use `Soniox.<ModelId>.<VoiceId>` (e.g., `Soniox.tts-rt-v2.Emma`).
   *   Supported model: `tts-rt-v2`. Browse the catalog via the
   *   [Voices API](https://developers.telnyx.com/api-reference/text-to-speech-commands/list-available-voices).
   *   Every voice speaks all supported languages; set `language` to the two-letter
   *   ISO 639-1 code of the text, for example `it`. SSML is not supported. Use
   *   `voice_settings` to configure `speed` (0.7 to 1.3) and `reduce_silence`.
   * - **xAI:** Use `xAI.<VoiceId>` (e.g., `xAI.eve`). Available voices: `eve`,
   *   `ara`, `rex`, `sal`, `leo`.
   * - **Humain:** Use `Humain.<VoiceId>` (e.g., `Humain.sara-ar`). Available voices:
   *   `sara-en`, `abdulaziz-en`, `sara-ar`, `abdulaziz-ar`, `nourah-ar`,
   *   `abdullah-ar`. Native Arabic (Saudi dialect) and English voices only — no
   *   `ModelId` segment.
   */
  voice?: string;

  /**
   * The settings associated with the voice selected
   */
  voice_settings?:
    | ElevenLabsVoiceSettings
    | TelnyxVoiceSettings
    | AwsVoiceSettings
    | Shared.MinimaxVoiceSettings
    | Shared.AzureVoiceSettings
    | Shared.ResembleVoiceSettings
    | Shared.InworldVoiceSettings
    | Shared.XaiVoiceSettings
    | SonioxVoiceSettings;
}

export namespace ActionStartConversationRelayParams {
  /**
   * Custom parameters for the Conversation Relay session. Pass key-value data as
   * `assistant.dynamic_variables` to make it available to the relay session.
   */
  export interface Assistant {
    /**
     * Custom key-value parameters forwarded to the Conversation Relay session.
     */
    dynamic_variables?: { [key: string]: string };

    [k: string]: unknown;
  }

  /**
   * Conversation Relay connection settings. This object can provide `url`,
   * `dtmf_detection`, `interruptible`, `interruptible_greeting`, and `languages`.
   * Top-level aliases override nested values when both are present.
   */
  export interface ConversationRelaySettings {
    /**
     * WebSocket URL for your Conversation Relay server. Must start with `ws://` or
     * `wss://`.
     */
    url: string;

    /**
     * Whether to enable DTMF detection during the relay session.
     */
    dtmf_detection?: boolean;

    /**
     * An opt-in array of outbound WebSocket message streams to subscribe to.
     * Recognized values are `speaker-events` (sends `agentSpeaking` and
     * `clientSpeaking` messages) and `tokens-played` (sends `tokensPlayed` messages
     * carrying the text just played over text-to-speech). When omitted, none of these
     * messages are sent. Unrecognized values are accepted and ignored. (The TeXML
     * `<ConversationRelay events="...">` attribute accepts the equivalent
     * space-separated string, which is normalized to this array.)
     */
    events?: Array<string>;

    /**
     * Controls when caller input can interrupt assistant speech. `any` allows speech
     * or DTMF interruptions; `none` disables interruptions; `speech` allows speech
     * only; `dtmf` allows DTMF only.
     */
    interruptible?: ActionsAPI.ConversationRelayInterruptible;

    /**
     * Controls when caller input can interrupt assistant speech. `any` allows speech
     * or DTMF interruptions; `none` disables interruptions; `speech` allows speech
     * only; `dtmf` allows DTMF only.
     */
    interruptible_greeting?: ActionsAPI.ConversationRelayInterruptible;

    /**
     * Language-specific TTS and transcription settings.
     */
    languages?: Array<CallsAPI.ConversationRelayLanguage>;
  }
}

export interface ActionStopConversationRelayParams {
  /**
   * Use this field to add state to subsequent webhooks. It must be a valid Base-64
   * encoded string.
   */
  client_state?: string;

  /**
   * Use this field to avoid duplicate commands. Telnyx will ignore any command with
   * the same `command_id` for the same `call_control_id`.
   */
  command_id?: string;
}

export interface ActionPayParams {
  /**
   * Amount to charge. Required when `transaction_type` is `charge`.
   */
  amount?: number;

  /**
   * Base64-encoded state included in subsequent webhooks.
   */
  client_state?: string;

  /**
   * Idempotency key for the command. Telnyx ignores a duplicate command with the
   * same `command_id` for the same `call_control_id`.
   */
  command_id?: string;

  /**
   * Name of the Pay connector used to process the transaction.
   */
  connector_name?: string;

  /**
   * ISO 4217 alphabetic currency code for the transaction, in upper or lower case.
   * Pay accepts every code in ISO 4217 List One, including fund codes, except codes
   * without a minor unit (precious metals, SDR, bond-market units, `XTS`, and
   * `XXX`). Pay does not check whether the payment processor supports the currency;
   * the processor rejects unsupported currencies.
   */
  currency?: string;

  /**
   * Optional description forwarded with the payment transaction.
   */
  description?: string;

  /**
   * Time in milliseconds to wait between consecutive DTMF digits.
   */
  inter_digit_timeout_millis?: number;

  /**
   * Language used for payment prompts.
   */
  language?: string;

  /**
   * Maximum number of attempts for each payment collection step.
   */
  max_attempts?: number;

  /**
   * Metadata forwarded to the Pay connector.
   */
  metadata?: { [key: string]: unknown };

  /**
   * Minimum number of digits the caller must enter when collecting a credit-card
   * billing postal code. Applies only when `postal_code` is `true` or `"true"` and
   * no `payment_token` is supplied. The default is 1. The maximum number of digits
   * collected is the greater of 10 and this value. This does not validate the length
   * of a postal code supplied directly in `postal_code`.
   */
  min_postal_code_length?: number;

  /**
   * Additional parameters forwarded to the Pay connector.
   */
  parameters?: { [key: string]: unknown };

  /**
   * Payment method to collect.
   */
  payment_method?: 'credit-card' | 'ach-debit';

  /**
   * Existing payment token. When supplied, payment-detail collection is skipped.
   */
  payment_token?: string;

  /**
   * Controls billing postal code collection for credit-card payments when no
   * `payment_token` is supplied. Set to `true` or the string `"true"` (the default)
   * to prompt the caller for a postal code. Set to `false` or the string `"false"`
   * to skip the postal code prompt without supplying a postal code to the payment
   * connector. Supply any other non-empty string, such as `"90210"`, to use that
   * postal code without prompting. Empty or whitespace-only strings are rejected.
   * This option does not affect ACH debit payments or payments using an existing
   * token.
   */
  postal_code?: string | boolean;

  /**
   * Custom text-to-speech prompts keyed by payment collection step.
   */
  prompts?: ActionPayParams.Prompts;

  /**
   * Speech synthesis service level used for payment prompts. Pay defaults to
   * `premium`.
   */
  service_level?: string;

  /**
   * Time in milliseconds to wait for DTMF input for each collection step.
   */
  timeout_millis?: number;

  /**
   * Transaction to perform. If omitted, Pay infers `tokenize` when `amount` is
   * absent or zero and `charge` when `amount` is positive.
   */
  transaction_type?: 'charge' | 'tokenize';

  /**
   * Restricts accepted card numbers to the listed card types. When the caller enters
   * a card number that does not match one of the listed types, Pay treats the input
   * as invalid and re-prompts for the card number. Cannot be used together with
   * `payment_token`.
   */
  valid_card_types?: Array<
    'visa' | 'mastercard' | 'amex' | 'maestro' | 'discover' | 'optima' | 'jcb' | 'diners-club' | 'enroute'
  >;

  /**
   * Voice used for payment prompts. Accepts `male`, `female`, or a provider voice in
   * `<Provider>.<Model>.<VoiceId>` format, for example `AWS.Polly.Joanna`,
   * `Telnyx.KokoroTTS.af`, or `ElevenLabs.eleven_flash_v2_5.<voice_id>`. ElevenLabs
   * voices, including cloned and library voices referenced by their ElevenLabs voice
   * ID, require `voice_settings.api_key_ref`. The voice is used for every prompt in
   * the Pay session, including custom `prompts`. Community TTS voices are not
   * supported for Pay prompts.
   */
  voice?: string;

  /**
   * Provider credentials for the prompt `voice`. Pay uses only `api_key_ref` and
   * ignores every other key. Required for ElevenLabs voices.
   */
  voice_settings?: ActionPayParams.VoiceSettings;
}

export namespace ActionPayParams {
  /**
   * Custom text-to-speech prompts keyed by payment collection step.
   */
  export interface Prompts {
    /**
     * A default prompt string or an ordered list of qualified prompts.
     */
    'bank-account-number'?: ActionsAPI.PayPromptValue;

    /**
     * A default prompt string or an ordered list of qualified prompts.
     */
    'bank-routing-number'?: ActionsAPI.PayPromptValue;

    /**
     * A default prompt string or an ordered list of qualified prompts.
     */
    'expiration-date'?: ActionsAPI.PayPromptValue;

    /**
     * A default prompt string or an ordered list of qualified prompts.
     */
    'payment-card-number'?: ActionsAPI.PayPromptValue;

    /**
     * A default prompt string or an ordered list of qualified prompts.
     */
    'postal-code'?: ActionsAPI.PayPromptValue;

    /**
     * A default prompt string or an ordered list of qualified prompts.
     */
    'security-code'?: ActionsAPI.PayPromptValue;
  }

  /**
   * Provider credentials for the prompt `voice`. Pay uses only `api_key_ref` and
   * ignores every other key. Required for ElevenLabs voices.
   */
  export interface VoiceSettings {
    /**
     * The `identifier` of an
     * [integration secret](https://developers.telnyx.com/api-reference/integration-secrets/create-a-secret)
     * that holds the ElevenLabs API key. The key must belong to a workspace on the
     * global ElevenLabs API; keys from ElevenLabs data-residency workspaces are not
     * supported for Pay prompts.
     */
    api_key_ref?: string;
  }
}

export declare namespace Actions {
  export {
    type AIAssistantJoinParticipant as AIAssistantJoinParticipant,
    type AssistantMessage as AssistantMessage,
    type AwsVoiceSettings as AwsVoiceSettings,
    type CallControlCommandResult as CallControlCommandResult,
    type CallControlCommandResultWithConversationID as CallControlCommandResultWithConversationID,
    type ConversationRelayInterruptible as ConversationRelayInterruptible,
    type ConversationRelayTranscriptionEngineConfig as ConversationRelayTranscriptionEngineConfig,
    type DeepgramEnglishTranscriptionLanguage as DeepgramEnglishTranscriptionLanguage,
    type DeepgramNova2Config as DeepgramNova2Config,
    type DeepgramNova3Config as DeepgramNova3Config,
    type DeveloperMessage as DeveloperMessage,
    type ElevenLabsVoiceSettings as ElevenLabsVoiceSettings,
    type GoogleTranscriptionLanguage as GoogleTranscriptionLanguage,
    type InterruptionSettings as InterruptionSettings,
    type Loopcount as Loopcount,
    type PayPromptValue as PayPromptValue,
    type SonioxVoiceSettings as SonioxVoiceSettings,
    type StopRecordingRequest as StopRecordingRequest,
    type SystemMessage as SystemMessage,
    type TelnyxTranscriptionLanguage as TelnyxTranscriptionLanguage,
    type TelnyxVoiceSettings as TelnyxVoiceSettings,
    type ToolMessage as ToolMessage,
    type TranscriptionConfig as TranscriptionConfig,
    type TranscriptionEngineAConfig as TranscriptionEngineAConfig,
    type TranscriptionEngineAssemblyaiConfig as TranscriptionEngineAssemblyaiConfig,
    type TranscriptionEngineAzureConfig as TranscriptionEngineAzureConfig,
    type TranscriptionEngineBConfig as TranscriptionEngineBConfig,
    type TranscriptionEngineCohereConfig as TranscriptionEngineCohereConfig,
    type TranscriptionEngineDeepgramConfig as TranscriptionEngineDeepgramConfig,
    type TranscriptionEngineGoogleConfig as TranscriptionEngineGoogleConfig,
    type TranscriptionEngineHumainConfig as TranscriptionEngineHumainConfig,
    type TranscriptionEngineParakeetConfig as TranscriptionEngineParakeetConfig,
    type TranscriptionEngineReson8Config as TranscriptionEngineReson8Config,
    type TranscriptionEngineSonioxConfig as TranscriptionEngineSonioxConfig,
    type TranscriptionEngineSpeechmaticsConfig as TranscriptionEngineSpeechmaticsConfig,
    type TranscriptionEngineTelnyxConfig as TranscriptionEngineTelnyxConfig,
    type TranscriptionEngineXaiConfig as TranscriptionEngineXaiConfig,
    type TranscriptionStartRequest as TranscriptionStartRequest,
    type UserMessage as UserMessage,
    type ActionAddAIAssistantMessagesResponse as ActionAddAIAssistantMessagesResponse,
    type ActionAnswerResponse as ActionAnswerResponse,
    type ActionBridgeResponse as ActionBridgeResponse,
    type ActionEnqueueResponse as ActionEnqueueResponse,
    type ActionGatherResponse as ActionGatherResponse,
    type ActionGatherUsingAIResponse as ActionGatherUsingAIResponse,
    type ActionGatherUsingAudioResponse as ActionGatherUsingAudioResponse,
    type ActionGatherUsingSpeakResponse as ActionGatherUsingSpeakResponse,
    type ActionHangupResponse as ActionHangupResponse,
    type ActionJoinAIAssistantResponse as ActionJoinAIAssistantResponse,
    type ActionLeaveQueueResponse as ActionLeaveQueueResponse,
    type ActionPauseRecordingResponse as ActionPauseRecordingResponse,
    type ActionPayResponse as ActionPayResponse,
    type ActionReferResponse as ActionReferResponse,
    type ActionRejectResponse as ActionRejectResponse,
    type ActionResumeRecordingResponse as ActionResumeRecordingResponse,
    type ActionSendDtmfResponse as ActionSendDtmfResponse,
    type ActionSendSipInfoResponse as ActionSendSipInfoResponse,
    type ActionSpeakResponse as ActionSpeakResponse,
    type ActionStartAIAssistantResponse as ActionStartAIAssistantResponse,
    type ActionStartConversationRelayResponse as ActionStartConversationRelayResponse,
    type ActionStartForkingResponse as ActionStartForkingResponse,
    type ActionStartNoiseSuppressionResponse as ActionStartNoiseSuppressionResponse,
    type ActionStartPlaybackResponse as ActionStartPlaybackResponse,
    type ActionStartRecordingResponse as ActionStartRecordingResponse,
    type ActionStartSiprecResponse as ActionStartSiprecResponse,
    type ActionStartStreamingResponse as ActionStartStreamingResponse,
    type ActionStartTranscriptionResponse as ActionStartTranscriptionResponse,
    type ActionStopAIAssistantResponse as ActionStopAIAssistantResponse,
    type ActionStopConversationRelayResponse as ActionStopConversationRelayResponse,
    type ActionStopForkingResponse as ActionStopForkingResponse,
    type ActionStopGatherResponse as ActionStopGatherResponse,
    type ActionStopNoiseSuppressionResponse as ActionStopNoiseSuppressionResponse,
    type ActionStopPlaybackResponse as ActionStopPlaybackResponse,
    type ActionStopRecordingResponse as ActionStopRecordingResponse,
    type ActionStopSiprecResponse as ActionStopSiprecResponse,
    type ActionStopStreamingResponse as ActionStopStreamingResponse,
    type ActionStopTranscriptionResponse as ActionStopTranscriptionResponse,
    type ActionSwitchSupervisorRoleResponse as ActionSwitchSupervisorRoleResponse,
    type ActionTransferResponse as ActionTransferResponse,
    type ActionUpdateClientStateResponse as ActionUpdateClientStateResponse,
    type ActionStartAIAssistantParams as ActionStartAIAssistantParams,
    type ActionStopAIAssistantParams as ActionStopAIAssistantParams,
    type ActionAnswerParams as ActionAnswerParams,
    type ActionBridgeParams as ActionBridgeParams,
    type ActionUpdateClientStateParams as ActionUpdateClientStateParams,
    type ActionEnqueueParams as ActionEnqueueParams,
    type ActionStartForkingParams as ActionStartForkingParams,
    type ActionStopForkingParams as ActionStopForkingParams,
    type ActionGatherParams as ActionGatherParams,
    type ActionStopGatherParams as ActionStopGatherParams,
    type ActionGatherUsingAIParams as ActionGatherUsingAIParams,
    type ActionGatherUsingAudioParams as ActionGatherUsingAudioParams,
    type ActionGatherUsingSpeakParams as ActionGatherUsingSpeakParams,
    type ActionHangupParams as ActionHangupParams,
    type ActionLeaveQueueParams as ActionLeaveQueueParams,
    type ActionStartPlaybackParams as ActionStartPlaybackParams,
    type ActionStopPlaybackParams as ActionStopPlaybackParams,
    type ActionPauseRecordingParams as ActionPauseRecordingParams,
    type ActionResumeRecordingParams as ActionResumeRecordingParams,
    type ActionStartRecordingParams as ActionStartRecordingParams,
    type ActionStopRecordingParams as ActionStopRecordingParams,
    type ActionReferParams as ActionReferParams,
    type ActionRejectParams as ActionRejectParams,
    type ActionSendDtmfParams as ActionSendDtmfParams,
    type ActionSendSipInfoParams as ActionSendSipInfoParams,
    type ActionStartSiprecParams as ActionStartSiprecParams,
    type ActionStopSiprecParams as ActionStopSiprecParams,
    type ActionSpeakParams as ActionSpeakParams,
    type ActionStartStreamingParams as ActionStartStreamingParams,
    type ActionStopStreamingParams as ActionStopStreamingParams,
    type ActionStartNoiseSuppressionParams as ActionStartNoiseSuppressionParams,
    type ActionStopNoiseSuppressionParams as ActionStopNoiseSuppressionParams,
    type ActionSwitchSupervisorRoleParams as ActionSwitchSupervisorRoleParams,
    type ActionStartTranscriptionParams as ActionStartTranscriptionParams,
    type ActionStopTranscriptionParams as ActionStopTranscriptionParams,
    type ActionTransferParams as ActionTransferParams,
    type ActionAddAIAssistantMessagesParams as ActionAddAIAssistantMessagesParams,
    type ActionJoinAIAssistantParams as ActionJoinAIAssistantParams,
    type ActionStartConversationRelayParams as ActionStartConversationRelayParams,
    type ActionStopConversationRelayParams as ActionStopConversationRelayParams,
    type ActionPayParams as ActionPayParams,
  };
}
