# Shared

Types:

- <code><a href="./src/resources/shared.ts">APIError</a></code>
- <code><a href="./src/resources/shared.ts">AvailablePhoneNumbersMetadata</a></code>
- <code><a href="./src/resources/shared.ts">AzureVoiceSettings</a></code>
- <code><a href="./src/resources/shared.ts">BookAppointmentTool</a></code>
- <code><a href="./src/resources/shared.ts">BookAppointmentToolParams</a></code>
- <code><a href="./src/resources/shared.ts">CallControlBucketIDs</a></code>
- <code><a href="./src/resources/shared.ts">CallControlRetrievalTool</a></code>
- <code><a href="./src/resources/shared.ts">CheckAvailabilityTool</a></code>
- <code><a href="./src/resources/shared.ts">CheckAvailabilityToolParams</a></code>
- <code><a href="./src/resources/shared.ts">ConnectionJitterBuffer</a></code>
- <code><a href="./src/resources/shared.ts">ConnectionNoiseSuppressionDetails</a></code>
- <code><a href="./src/resources/shared.ts">ConnectionsPaginationMeta</a></code>
- <code><a href="./src/resources/shared.ts">CostInformation</a></code>
- <code><a href="./src/resources/shared.ts">Cursor</a></code>
- <code><a href="./src/resources/shared.ts">DocReqsRequirementType</a></code>
- <code><a href="./src/resources/shared.ts">Feature</a></code>
- <code><a href="./src/resources/shared.ts">HostedNumber</a></code>
- <code><a href="./src/resources/shared.ts">InworldVoiceSettings</a></code>
- <code><a href="./src/resources/shared.ts">MessagingError</a></code>
- <code><a href="./src/resources/shared.ts">MessagingFeatureSet</a></code>
- <code><a href="./src/resources/shared.ts">MessagingHostedNumberOrder</a></code>
- <code><a href="./src/resources/shared.ts">MessagingPaginationMeta</a></code>
- <code><a href="./src/resources/shared.ts">Metadata</a></code>
- <code><a href="./src/resources/shared.ts">MinimaxVoiceSettings</a></code>
- <code><a href="./src/resources/shared.ts">NetappsLocation</a></code>
- <code><a href="./src/resources/shared.ts">NumberHealthMetrics</a></code>
- <code><a href="./src/resources/shared.ts">PhoneNumberWithMessagingSettings</a></code>
- <code><a href="./src/resources/shared.ts">PhoneNumbersJobPhoneNumber</a></code>
- <code><a href="./src/resources/shared.ts">PortingOrderStatus</a></code>
- <code><a href="./src/resources/shared.ts">PortingOrdersExceptionType</a></code>
- <code><a href="./src/resources/shared.ts">RegionInformation</a></code>
- <code><a href="./src/resources/shared.ts">ReputationData</a></code>
- <code><a href="./src/resources/shared.ts">ResembleVoiceSettings</a></code>
- <code><a href="./src/resources/shared.ts">RoomParticipant</a></code>
- <code><a href="./src/resources/shared.ts">ShortCode</a></code>
- <code><a href="./src/resources/shared.ts">SimCardStatus</a></code>
- <code><a href="./src/resources/shared.ts">SimpleSimCard</a></code>
- <code><a href="./src/resources/shared.ts">SubNumberOrderRegulatoryRequirementWithValue</a></code>
- <code><a href="./src/resources/shared.ts">WhatsappTemplateData</a></code>
- <code><a href="./src/resources/shared.ts">XaiVoiceSettings</a></code>

# BrowserSessions

Types:

- <code><a href="./src/resources/browser-sessions/browser-sessions.ts">Session</a></code>
- <code><a href="./src/resources/browser-sessions/browser-sessions.ts">BrowserSessionCreateResponse</a></code>
- <code><a href="./src/resources/browser-sessions/browser-sessions.ts">BrowserSessionRetrieveResponse</a></code>
- <code><a href="./src/resources/browser-sessions/browser-sessions.ts">BrowserSessionListResponse</a></code>
- <code><a href="./src/resources/browser-sessions/browser-sessions.ts">BrowserSessionDeleteResponse</a></code>
- <code><a href="./src/resources/browser-sessions/browser-sessions.ts">BrowserSessionRetrieveArtifactResponse</a></code>

Methods:

- <code title="get /browser_sessions/{id}">client.browserSessions.<a href="./src/resources/browser-sessions/browser-sessions.ts">retrieve</a>(id) -> BrowserSessionRetrieveResponse</code>
- <code title="get /browser_sessions/{id}/artifacts/{artifactId}">client.browserSessions.<a href="./src/resources/browser-sessions/browser-sessions.ts">retrieveArtifact</a>(artifactID, { ...params }) -> BrowserSessionRetrieveArtifactResponse</code>
- <code title="get /browser_sessions">client.browserSessions.<a href="./src/resources/browser-sessions/browser-sessions.ts">list</a>({ ...params }) -> BrowserSessionListResponse</code>
- <code title="post /browser_sessions">client.browserSessions.<a href="./src/resources/browser-sessions/browser-sessions.ts">create</a>({ ...params }) -> BrowserSessionCreateResponse</code>
- <code title="delete /browser_sessions/{id}">client.browserSessions.<a href="./src/resources/browser-sessions/browser-sessions.ts">delete</a>(id) -> BrowserSessionDeleteResponse</code>

## Actions

Types:

- <code><a href="./src/resources/browser-sessions/actions.ts">ActionResponse</a></code>
- <code><a href="./src/resources/browser-sessions/actions.ts">ClickAction</a></code>
- <code><a href="./src/resources/browser-sessions/actions.ts">FillAction</a></code>
- <code><a href="./src/resources/browser-sessions/actions.ts">NavigateAction</a></code>
- <code><a href="./src/resources/browser-sessions/actions.ts">ObserveAction</a></code>
- <code><a href="./src/resources/browser-sessions/actions.ts">PressAction</a></code>
- <code><a href="./src/resources/browser-sessions/actions.ts">ScreenshotAction</a></code>
- <code><a href="./src/resources/browser-sessions/actions.ts">ScrollAction</a></code>
- <code><a href="./src/resources/browser-sessions/actions.ts">SelectAction</a></code>
- <code><a href="./src/resources/browser-sessions/actions.ts">WaitForAction</a></code>
- <code><a href="./src/resources/browser-sessions/actions.ts">ActionCreateResponse</a></code>
- <code><a href="./src/resources/browser-sessions/actions.ts">ActionRetrieveResponse</a></code>

Methods:

- <code title="post /browser_sessions/{id}/actions">client.browserSessions.actions.<a href="./src/resources/browser-sessions/actions.ts">create</a>(id, { ...params }) -> ActionCreateResponse</code>
- <code title="get /browser_sessions/{id}/actions/{actionId}">client.browserSessions.actions.<a href="./src/resources/browser-sessions/actions.ts">retrieve</a>(actionID, { ...params }) -> ActionRetrieveResponse</code>

# Legacy

## Reporting

### BatchDetailRecords

Types:

- <code><a href="./src/resources/legacy/reporting/batch-detail-records/batch-detail-records.ts">Filter</a></code>

#### Messaging

Types:

- <code><a href="./src/resources/legacy/reporting/batch-detail-records/messaging.ts">BatchCsvPaginationMeta</a></code>
- <code><a href="./src/resources/legacy/reporting/batch-detail-records/messaging.ts">BatchCsvPaginationMeta705dfa7312</a></code>
- <code><a href="./src/resources/legacy/reporting/batch-detail-records/messaging.ts">MdrDetailReportResponse</a></code>
- <code><a href="./src/resources/legacy/reporting/batch-detail-records/messaging.ts">MessagingCreateResponse</a></code>
- <code><a href="./src/resources/legacy/reporting/batch-detail-records/messaging.ts">MessagingRetrieveResponse</a></code>
- <code><a href="./src/resources/legacy/reporting/batch-detail-records/messaging.ts">MessagingDeleteResponse</a></code>

Methods:

- <code title="get /legacy/reporting/batch_detail_records/messaging">client.legacy.reporting.batchDetailRecords.messaging.<a href="./src/resources/legacy/reporting/batch-detail-records/messaging.ts">list</a>({ ...params }) -> MdrDetailReportResponsesDefaultFlatPagination</code>
- <code title="post /legacy/reporting/batch_detail_records/messaging">client.legacy.reporting.batchDetailRecords.messaging.<a href="./src/resources/legacy/reporting/batch-detail-records/messaging.ts">create</a>({ ...params }) -> MessagingCreateResponse</code>
- <code title="delete /legacy/reporting/batch_detail_records/messaging/{id}">client.legacy.reporting.batchDetailRecords.messaging.<a href="./src/resources/legacy/reporting/batch-detail-records/messaging.ts">delete</a>(id) -> MessagingDeleteResponse</code>
- <code title="get /legacy/reporting/batch_detail_records/messaging/{id}">client.legacy.reporting.batchDetailRecords.messaging.<a href="./src/resources/legacy/reporting/batch-detail-records/messaging.ts">retrieve</a>(id) -> MessagingRetrieveResponse</code>

#### SpeechToText

Types:

- <code><a href="./src/resources/legacy/reporting/batch-detail-records/speech-to-text.ts">SttDetailReportResponse</a></code>
- <code><a href="./src/resources/legacy/reporting/batch-detail-records/speech-to-text.ts">SpeechToTextCreateResponse</a></code>
- <code><a href="./src/resources/legacy/reporting/batch-detail-records/speech-to-text.ts">SpeechToTextRetrieveResponse</a></code>
- <code><a href="./src/resources/legacy/reporting/batch-detail-records/speech-to-text.ts">SpeechToTextListResponse</a></code>
- <code><a href="./src/resources/legacy/reporting/batch-detail-records/speech-to-text.ts">SpeechToTextDeleteResponse</a></code>

Methods:

- <code title="get /legacy/reporting/batch_detail_records/speech_to_text">client.legacy.reporting.batchDetailRecords.speechToText.<a href="./src/resources/legacy/reporting/batch-detail-records/speech-to-text.ts">list</a>({ ...params }) -> SpeechToTextListResponse</code>
- <code title="post /legacy/reporting/batch_detail_records/speech_to_text">client.legacy.reporting.batchDetailRecords.speechToText.<a href="./src/resources/legacy/reporting/batch-detail-records/speech-to-text.ts">create</a>({ ...params }) -> SpeechToTextCreateResponse</code>
- <code title="delete /legacy/reporting/batch_detail_records/speech_to_text/{id}">client.legacy.reporting.batchDetailRecords.speechToText.<a href="./src/resources/legacy/reporting/batch-detail-records/speech-to-text.ts">delete</a>(id) -> SpeechToTextDeleteResponse</code>
- <code title="get /legacy/reporting/batch_detail_records/speech_to_text/{id}">client.legacy.reporting.batchDetailRecords.speechToText.<a href="./src/resources/legacy/reporting/batch-detail-records/speech-to-text.ts">retrieve</a>(id) -> SpeechToTextRetrieveResponse</code>

#### Voice

Types:

- <code><a href="./src/resources/legacy/reporting/batch-detail-records/voice.ts">CdrDetailedReqResponse</a></code>
- <code><a href="./src/resources/legacy/reporting/batch-detail-records/voice.ts">VoiceCreateResponse</a></code>
- <code><a href="./src/resources/legacy/reporting/batch-detail-records/voice.ts">VoiceRetrieveResponse</a></code>
- <code><a href="./src/resources/legacy/reporting/batch-detail-records/voice.ts">VoiceDeleteResponse</a></code>
- <code><a href="./src/resources/legacy/reporting/batch-detail-records/voice.ts">VoiceRetrieveFieldsResponse</a></code>

Methods:

- <code title="get /legacy/reporting/batch_detail_records/voice">client.legacy.reporting.batchDetailRecords.voice.<a href="./src/resources/legacy/reporting/batch-detail-records/voice.ts">list</a>({ ...params }) -> CdrDetailedReqResponsesDefaultFlatPagination</code>
- <code title="post /legacy/reporting/batch_detail_records/voice">client.legacy.reporting.batchDetailRecords.voice.<a href="./src/resources/legacy/reporting/batch-detail-records/voice.ts">create</a>({ ...params }) -> VoiceCreateResponse</code>
- <code title="get /legacy/reporting/batch_detail_records/voice/fields">client.legacy.reporting.batchDetailRecords.voice.<a href="./src/resources/legacy/reporting/batch-detail-records/voice.ts">retrieveFields</a>() -> VoiceRetrieveFieldsResponse</code>
- <code title="delete /legacy/reporting/batch_detail_records/voice/{id}">client.legacy.reporting.batchDetailRecords.voice.<a href="./src/resources/legacy/reporting/batch-detail-records/voice.ts">delete</a>(id) -> VoiceDeleteResponse</code>
- <code title="get /legacy/reporting/batch_detail_records/voice/{id}">client.legacy.reporting.batchDetailRecords.voice.<a href="./src/resources/legacy/reporting/batch-detail-records/voice.ts">retrieve</a>(id) -> VoiceRetrieveResponse</code>

### UsageReports

Types:

- <code><a href="./src/resources/legacy/reporting/usage-reports/usage-reports.ts">UsageReportRetrieveSpeechToTextResponse</a></code>

Methods:

- <code title="get /legacy/reporting/usage_reports/speech_to_text">client.legacy.reporting.usageReports.<a href="./src/resources/legacy/reporting/usage-reports/usage-reports.ts">retrieveSpeechToText</a>({ ...params }) -> UsageReportRetrieveSpeechToTextResponse</code>

#### Messaging

Types:

- <code><a href="./src/resources/legacy/reporting/usage-reports/messaging.ts">MdrUsageReportResponseLegacy</a></code>
- <code><a href="./src/resources/legacy/reporting/usage-reports/messaging.ts">StandardPaginationMeta</a></code>
- <code><a href="./src/resources/legacy/reporting/usage-reports/messaging.ts">StandardPaginationMetaFfba4faa88</a></code>
- <code><a href="./src/resources/legacy/reporting/usage-reports/messaging.ts">MessagingCreateResponse</a></code>
- <code><a href="./src/resources/legacy/reporting/usage-reports/messaging.ts">MessagingRetrieveResponse</a></code>
- <code><a href="./src/resources/legacy/reporting/usage-reports/messaging.ts">MessagingDeleteResponse</a></code>

Methods:

- <code title="get /legacy/reporting/usage_reports/messaging">client.legacy.reporting.usageReports.messaging.<a href="./src/resources/legacy/reporting/usage-reports/messaging.ts">list</a>({ ...params }) -> MdrUsageReportResponseLegaciesPerPagePagination</code>
- <code title="post /legacy/reporting/usage_reports/messaging">client.legacy.reporting.usageReports.messaging.<a href="./src/resources/legacy/reporting/usage-reports/messaging.ts">create</a>({ ...params }) -> MessagingCreateResponse</code>
- <code title="delete /legacy/reporting/usage_reports/messaging/{id}">client.legacy.reporting.usageReports.messaging.<a href="./src/resources/legacy/reporting/usage-reports/messaging.ts">delete</a>(id) -> MessagingDeleteResponse</code>
- <code title="get /legacy/reporting/usage_reports/messaging/{id}">client.legacy.reporting.usageReports.messaging.<a href="./src/resources/legacy/reporting/usage-reports/messaging.ts">retrieve</a>(id) -> MessagingRetrieveResponse</code>

#### NumberLookup

Types:

- <code><a href="./src/resources/legacy/reporting/usage-reports/number-lookup.ts">TelcoDataAggregation</a></code>
- <code><a href="./src/resources/legacy/reporting/usage-reports/number-lookup.ts">TelcoDataUsageRecord</a></code>
- <code><a href="./src/resources/legacy/reporting/usage-reports/number-lookup.ts">TelcoDataUsageReportResponse</a></code>
- <code><a href="./src/resources/legacy/reporting/usage-reports/number-lookup.ts">NumberLookupCreateResponse</a></code>
- <code><a href="./src/resources/legacy/reporting/usage-reports/number-lookup.ts">NumberLookupRetrieveResponse</a></code>

Methods:

- <code title="get /legacy/reporting/usage_reports/number_lookup">client.legacy.reporting.usageReports.numberLookup.<a href="./src/resources/legacy/reporting/usage-reports/number-lookup.ts">list</a>({ ...params }) -> TelcoDataUsageReportResponsesPerPagePagination</code>
- <code title="post /legacy/reporting/usage_reports/number_lookup">client.legacy.reporting.usageReports.numberLookup.<a href="./src/resources/legacy/reporting/usage-reports/number-lookup.ts">create</a>({ ...params }) -> NumberLookupCreateResponse</code>
- <code title="delete /legacy/reporting/usage_reports/number_lookup/{id}">client.legacy.reporting.usageReports.numberLookup.<a href="./src/resources/legacy/reporting/usage-reports/number-lookup.ts">delete</a>(id) -> void</code>
- <code title="get /legacy/reporting/usage_reports/number_lookup/{id}">client.legacy.reporting.usageReports.numberLookup.<a href="./src/resources/legacy/reporting/usage-reports/number-lookup.ts">retrieve</a>(id) -> NumberLookupRetrieveResponse</code>

#### Voice

Types:

- <code><a href="./src/resources/legacy/reporting/usage-reports/voice.ts">CdrUsageReportResponseLegacy</a></code>
- <code><a href="./src/resources/legacy/reporting/usage-reports/voice.ts">VoiceCreateResponse</a></code>
- <code><a href="./src/resources/legacy/reporting/usage-reports/voice.ts">VoiceRetrieveResponse</a></code>
- <code><a href="./src/resources/legacy/reporting/usage-reports/voice.ts">VoiceDeleteResponse</a></code>

Methods:

- <code title="get /legacy/reporting/usage_reports/voice">client.legacy.reporting.usageReports.voice.<a href="./src/resources/legacy/reporting/usage-reports/voice.ts">list</a>({ ...params }) -> CdrUsageReportResponseLegaciesPerPagePagination</code>
- <code title="post /legacy/reporting/usage_reports/voice">client.legacy.reporting.usageReports.voice.<a href="./src/resources/legacy/reporting/usage-reports/voice.ts">create</a>({ ...params }) -> VoiceCreateResponse</code>
- <code title="delete /legacy/reporting/usage_reports/voice/{id}">client.legacy.reporting.usageReports.voice.<a href="./src/resources/legacy/reporting/usage-reports/voice.ts">delete</a>(id) -> VoiceDeleteResponse</code>
- <code title="get /legacy/reporting/usage_reports/voice/{id}">client.legacy.reporting.usageReports.voice.<a href="./src/resources/legacy/reporting/usage-reports/voice.ts">retrieve</a>(id) -> VoiceRetrieveResponse</code>

# OAuth

Types:

- <code><a href="./src/resources/oauth.ts">OAuthRetrieveResponse</a></code>
- <code><a href="./src/resources/oauth.ts">OAuthGrantsResponse</a></code>
- <code><a href="./src/resources/oauth.ts">OAuthIntrospectResponse</a></code>
- <code><a href="./src/resources/oauth.ts">OAuthRegisterResponse</a></code>
- <code><a href="./src/resources/oauth.ts">OAuthRetrieveAuthorizeResponse</a></code>
- <code><a href="./src/resources/oauth.ts">OAuthRetrieveJwksResponse</a></code>
- <code><a href="./src/resources/oauth.ts">OAuthTokenResponse</a></code>

Methods:

- <code title="get /oauth/authorize">client.oauth.<a href="./src/resources/oauth.ts">retrieveAuthorize</a>({ ...params }) -> string</code>
- <code title="get /oauth/consent/{consent_token}">client.oauth.<a href="./src/resources/oauth.ts">retrieve</a>(consentToken) -> OAuthRetrieveResponse</code>
- <code title="post /oauth/grants">client.oauth.<a href="./src/resources/oauth.ts">grants</a>({ ...params }) -> OAuthGrantsResponse</code>
- <code title="post /oauth/introspect">client.oauth.<a href="./src/resources/oauth.ts">introspect</a>({ ...params }) -> OAuthIntrospectResponse</code>
- <code title="get /oauth/jwks">client.oauth.<a href="./src/resources/oauth.ts">retrieveJwks</a>() -> OAuthRetrieveJwksResponse</code>
- <code title="post /oauth/register">client.oauth.<a href="./src/resources/oauth.ts">register</a>({ ...params }) -> OAuthRegisterResponse</code>
- <code title="post /oauth/token">client.oauth.<a href="./src/resources/oauth.ts">token</a>({ ...params }) -> OAuthTokenResponse</code>

# OAuthClients

Types:

- <code><a href="./src/resources/oauth-clients.ts">OAuthClient</a></code>
- <code><a href="./src/resources/oauth-clients.ts">PaginationMetaOAuth</a></code>
- <code><a href="./src/resources/oauth-clients.ts">OAuthClientCreateResponse</a></code>
- <code><a href="./src/resources/oauth-clients.ts">OAuthClientRetrieveResponse</a></code>
- <code><a href="./src/resources/oauth-clients.ts">OAuthClientUpdateResponse</a></code>

Methods:

- <code title="get /oauth_clients">client.oauthClients.<a href="./src/resources/oauth-clients.ts">list</a>({ ...params }) -> OAuthClientsDefaultFlatPagination</code>
- <code title="post /oauth_clients">client.oauthClients.<a href="./src/resources/oauth-clients.ts">create</a>({ ...params }) -> OAuthClientCreateResponse</code>
- <code title="delete /oauth_clients/{id}">client.oauthClients.<a href="./src/resources/oauth-clients.ts">delete</a>(id) -> void</code>
- <code title="get /oauth_clients/{id}">client.oauthClients.<a href="./src/resources/oauth-clients.ts">retrieve</a>(id) -> OAuthClientRetrieveResponse</code>
- <code title="patch /oauth_clients/{id}">client.oauthClients.<a href="./src/resources/oauth-clients.ts">update</a>(id, { ...params }) -> OAuthClientUpdateResponse</code>

# OAuthGrants

Types:

- <code><a href="./src/resources/oauth-grants.ts">OAuthGrant</a></code>
- <code><a href="./src/resources/oauth-grants.ts">OAuthGrantRetrieveResponse</a></code>
- <code><a href="./src/resources/oauth-grants.ts">OAuthGrantDeleteResponse</a></code>

Methods:

- <code title="get /oauth_grants">client.oauthGrants.<a href="./src/resources/oauth-grants.ts">list</a>({ ...params }) -> OAuthGrantsDefaultFlatPagination</code>
- <code title="delete /oauth_grants/{id}">client.oauthGrants.<a href="./src/resources/oauth-grants.ts">delete</a>(id) -> OAuthGrantDeleteResponse</code>
- <code title="get /oauth_grants/{id}">client.oauthGrants.<a href="./src/resources/oauth-grants.ts">retrieve</a>(id) -> OAuthGrantRetrieveResponse</code>

# Webhooks

Types:

- <code><a href="./src/resources/webhooks.ts">CallAIGatherEnded</a></code>
- <code><a href="./src/resources/webhooks.ts">CallAIGatherMessageHistoryUpdated</a></code>
- <code><a href="./src/resources/webhooks.ts">CallAIGatherPartialResults</a></code>
- <code><a href="./src/resources/webhooks.ts">CallAnswered</a></code>
- <code><a href="./src/resources/webhooks.ts">CallBridged</a></code>
- <code><a href="./src/resources/webhooks.ts">CallConversationEnded</a></code>
- <code><a href="./src/resources/webhooks.ts">CallConversationInsightsGenerated</a></code>
- <code><a href="./src/resources/webhooks.ts">CallDtmfReceived</a></code>
- <code><a href="./src/resources/webhooks.ts">CallEnqueued</a></code>
- <code><a href="./src/resources/webhooks.ts">CallForkStarted</a></code>
- <code><a href="./src/resources/webhooks.ts">CallForkStopped</a></code>
- <code><a href="./src/resources/webhooks.ts">CallGatherEnded</a></code>
- <code><a href="./src/resources/webhooks.ts">CallHangup</a></code>
- <code><a href="./src/resources/webhooks.ts">CallInitiated</a></code>
- <code><a href="./src/resources/webhooks.ts">CallLeftQueue</a></code>
- <code><a href="./src/resources/webhooks.ts">CallMachineDetectionEnded</a></code>
- <code><a href="./src/resources/webhooks.ts">CallMachineGreetingEnded</a></code>
- <code><a href="./src/resources/webhooks.ts">CallMachinePremiumDetectionEnded</a></code>
- <code><a href="./src/resources/webhooks.ts">CallMachinePremiumGreetingEnded</a></code>
- <code><a href="./src/resources/webhooks.ts">CallPlaybackEnded</a></code>
- <code><a href="./src/resources/webhooks.ts">CallPlaybackStarted</a></code>
- <code><a href="./src/resources/webhooks.ts">CallRecordingError</a></code>
- <code><a href="./src/resources/webhooks.ts">CallRecordingSaved</a></code>
- <code><a href="./src/resources/webhooks.ts">CallRecordingTranscriptionSaved</a></code>
- <code><a href="./src/resources/webhooks.ts">CallReferCompleted</a></code>
- <code><a href="./src/resources/webhooks.ts">CallReferFailed</a></code>
- <code><a href="./src/resources/webhooks.ts">CallReferStarted</a></code>
- <code><a href="./src/resources/webhooks.ts">CallSiprecFailed</a></code>
- <code><a href="./src/resources/webhooks.ts">CallSiprecStarted</a></code>
- <code><a href="./src/resources/webhooks.ts">CallSiprecStopped</a></code>
- <code><a href="./src/resources/webhooks.ts">CallSpeakEnded</a></code>
- <code><a href="./src/resources/webhooks.ts">CallSpeakStarted</a></code>
- <code><a href="./src/resources/webhooks.ts">CallStreamingFailed</a></code>
- <code><a href="./src/resources/webhooks.ts">CallStreamingStarted</a></code>
- <code><a href="./src/resources/webhooks.ts">CallStreamingStopped</a></code>
- <code><a href="./src/resources/webhooks.ts">CampaignStatusUpdate</a></code>
- <code><a href="./src/resources/webhooks.ts">ConferenceCreated</a></code>
- <code><a href="./src/resources/webhooks.ts">ConferenceEnded</a></code>
- <code><a href="./src/resources/webhooks.ts">ConferenceFloorChanged</a></code>
- <code><a href="./src/resources/webhooks.ts">ConferenceParticipantJoined</a></code>
- <code><a href="./src/resources/webhooks.ts">ConferenceParticipantLeft</a></code>
- <code><a href="./src/resources/webhooks.ts">ConferenceParticipantPlaybackEnded</a></code>
- <code><a href="./src/resources/webhooks.ts">ConferenceParticipantPlaybackStarted</a></code>
- <code><a href="./src/resources/webhooks.ts">ConferenceParticipantSpeakEnded</a></code>
- <code><a href="./src/resources/webhooks.ts">ConferenceParticipantSpeakStarted</a></code>
- <code><a href="./src/resources/webhooks.ts">ConferencePlaybackEnded</a></code>
- <code><a href="./src/resources/webhooks.ts">ConferencePlaybackStarted</a></code>
- <code><a href="./src/resources/webhooks.ts">ConferenceRecordingSaved</a></code>
- <code><a href="./src/resources/webhooks.ts">ConferenceSpeakEnded</a></code>
- <code><a href="./src/resources/webhooks.ts">ConferenceSpeakStarted</a></code>
- <code><a href="./src/resources/webhooks.ts">FaxDelivered</a></code>
- <code><a href="./src/resources/webhooks.ts">FaxFailed</a></code>
- <code><a href="./src/resources/webhooks.ts">FaxMediaProcessed</a></code>
- <code><a href="./src/resources/webhooks.ts">FaxQueued</a></code>
- <code><a href="./src/resources/webhooks.ts">FaxSendingStarted</a></code>
- <code><a href="./src/resources/webhooks.ts">InboundMessage</a></code>
- <code><a href="./src/resources/webhooks.ts">InboundSipHeader</a></code>
- <code><a href="./src/resources/webhooks.ts">MessagingInboundMessage</a></code>
- <code><a href="./src/resources/webhooks.ts">NumberOrderStatusUpdate</a></code>
- <code><a href="./src/resources/webhooks.ts">OutboundMessage</a></code>
- <code><a href="./src/resources/webhooks.ts">ReplacedLinkClick</a></code>
- <code><a href="./src/resources/webhooks.ts">Transcription</a></code>
- <code><a href="./src/resources/webhooks.ts">WhatsappAccountUpdate</a></code>
- <code><a href="./src/resources/webhooks.ts">WhatsappMessageEcho</a></code>
- <code><a href="./src/resources/webhooks.ts">CallAIGatherEndedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">CallAIGatherMessageHistoryUpdatedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">CallAIGatherPartialResultsWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">ArtifactCompletedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">ArtifactFailedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">CallAnalyzedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">CallAnsweredWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">CallBridgedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">CallConversationCreatedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">CallConversationEndedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">CallConversationInsightsGeneratedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">CallConversationMessagesAddedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">CallConversationStartFailedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">CallCostWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">CallDeepfakeDetectionErrorWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">CallDeepfakeDetectionResultWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">CallDtmfReceivedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">CallEnqueuedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">CallForkStartedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">CallForkStoppedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">CallGatherEndedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">CallHangupWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">CallHoldWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">CallInitiatedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">CallLeftQueueWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">CallMachineDetectionEndedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">CallMachineGreetingEndedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">CallMachinePremiumCallScreeningDetectedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">CallMachinePremiumDetectionEndedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">CallMachinePremiumDetectionStartedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">CallMachinePremiumGreetingEndedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">CallPaymentCompletedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">CallPaymentProgressWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">CallPlaybackEndedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">CallPlaybackStartedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">CallRecordingErrorWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">CallRecordingSavedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">CallRecordingTranscriptionSavedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">CallReferCompletedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">CallReferFailedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">CallReferStartedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">CallSiprecFailedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">CallSiprecStartedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">CallSiprecStoppedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">CallSpeakEndedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">CallSpeakStartedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">CallStreamingFailedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">CallStreamingStartedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">CallStreamingStoppedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">CallUnholdWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">ConferenceCreatedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">ConferenceEndedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">ConferenceParticipantJoinedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">ConferenceParticipantLeftWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">ConferenceParticipantPlaybackEndedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">ConferenceParticipantPlaybackStartedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">ConferenceParticipantSpeakEndedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">ConferenceParticipantSpeakStartedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">ConferencePlaybackEndedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">ConferencePlaybackStartedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">ConferenceRecordingSavedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">ConferenceSpeakEndedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">ConferenceSpeakStartedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">DeliveryUpdateWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">HostedNumberOrderEventWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">InboundMessageWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">NumberReputationExternalVerificationStatusChangedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">NumberReputationNumberFlaggedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">NumberReputationNumberRemovedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">RecordingDeletedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">RecordingDeletionFailedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">RecordingExportFailedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">RecordingExportedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">ReplacedLinkClickWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">SessionStatusChangedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">TranscriptCompletedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">TranscriptDeletedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">TranscriptionWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">WhatsappWabaAddedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">CallAIGatherEndedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">CallAIGatherMessageHistoryUpdatedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">CallAIGatherPartialResultsWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">ArtifactCompletedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">ArtifactFailedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">CallAnalyzedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">CallAnsweredWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">CallBridgedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">CallConversationCreatedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">CallConversationEndedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">CallConversationInsightsGeneratedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">CallConversationMessagesAddedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">CallConversationStartFailedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">CallCostWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">CallDeepfakeDetectionErrorWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">CallDeepfakeDetectionResultWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">CallDtmfReceivedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">CallEnqueuedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">CallForkStartedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">CallForkStoppedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">CallGatherEndedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">CallHangupWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">CallHoldWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">CallInitiatedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">CallLeftQueueWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">CallMachineDetectionEndedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">CallMachineGreetingEndedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">CallMachinePremiumCallScreeningDetectedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">CallMachinePremiumDetectionEndedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">CallMachinePremiumDetectionStartedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">CallMachinePremiumGreetingEndedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">CallPaymentCompletedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">CallPaymentProgressWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">CallPlaybackEndedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">CallPlaybackStartedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">CallRecordingErrorWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">CallRecordingSavedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">CallRecordingTranscriptionSavedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">CallReferCompletedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">CallReferFailedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">CallReferStartedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">CallSiprecFailedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">CallSiprecStartedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">CallSiprecStoppedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">CallSpeakEndedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">CallSpeakStartedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">CallStreamingFailedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">CallStreamingStartedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">CallStreamingStoppedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">CallUnholdWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">ConferenceCreatedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">ConferenceEndedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">ConferenceParticipantJoinedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">ConferenceParticipantLeftWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">ConferenceParticipantPlaybackEndedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">ConferenceParticipantPlaybackStartedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">ConferenceParticipantSpeakEndedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">ConferenceParticipantSpeakStartedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">ConferencePlaybackEndedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">ConferencePlaybackStartedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">ConferenceRecordingSavedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">ConferenceSpeakEndedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">ConferenceSpeakStartedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">DeliveryUpdateWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">HostedNumberOrderEventWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">InboundMessageWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">NumberReputationExternalVerificationStatusChangedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">NumberReputationNumberFlaggedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">NumberReputationNumberRemovedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">RecordingDeletedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">RecordingDeletionFailedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">RecordingExportFailedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">RecordingExportedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">ReplacedLinkClickWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">SessionStatusChangedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">TranscriptCompletedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">TranscriptDeletedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">TranscriptionWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">WhatsappWabaAddedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">UnsafeUnwrapWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">UnwrapWebhookEvent</a></code>

Methods:

- <code>client.webhooks.<a href="./src/resources/webhooks.ts">unwrap</a>(body) -> void</code>
- <code>client.webhooks.<a href="./src/resources/webhooks.ts">unsafeUnwrap</a>(body) -> void</code>

# AccessIPAddress

Types:

- <code><a href="./src/resources/access-ip-address.ts">AccessIPAddressResponse</a></code>
- <code><a href="./src/resources/access-ip-address.ts">CloudflareSyncStatus</a></code>
- <code><a href="./src/resources/access-ip-address.ts">PaginationMetaCloudflareIPListSync</a></code>

Methods:

- <code title="get /access_ip_address">client.accessIPAddress.<a href="./src/resources/access-ip-address.ts">list</a>({ ...params }) -> AccessIPAddressResponsesDefaultFlatPagination</code>
- <code title="post /access_ip_address">client.accessIPAddress.<a href="./src/resources/access-ip-address.ts">create</a>({ ...params }) -> AccessIPAddressResponse</code>
- <code title="delete /access_ip_address/{access_ip_address_id}">client.accessIPAddress.<a href="./src/resources/access-ip-address.ts">delete</a>(accessIPAddressID) -> AccessIPAddressResponse</code>
- <code title="get /access_ip_address/{access_ip_address_id}">client.accessIPAddress.<a href="./src/resources/access-ip-address.ts">retrieve</a>(accessIPAddressID) -> AccessIPAddressResponse</code>

# AccessIPRanges

Types:

- <code><a href="./src/resources/access-ip-ranges.ts">AccessIPRange</a></code>

Methods:

- <code title="get /access_ip_ranges">client.accessIPRanges.<a href="./src/resources/access-ip-ranges.ts">list</a>({ ...params }) -> AccessIPRangesDefaultFlatPagination</code>
- <code title="post /access_ip_ranges">client.accessIPRanges.<a href="./src/resources/access-ip-ranges.ts">create</a>({ ...params }) -> AccessIPRange</code>
- <code title="delete /access_ip_ranges/{access_ip_range_id}">client.accessIPRanges.<a href="./src/resources/access-ip-ranges.ts">delete</a>(accessIPRangeID) -> AccessIPRange</code>

# Actions

Types:

- <code><a href="./src/resources/actions/actions.ts">WirelessError</a></code>

## Purchase

Types:

- <code><a href="./src/resources/actions/purchase.ts">WirelessErrorC5290d5308</a></code>
- <code><a href="./src/resources/actions/purchase.ts">PurchaseCreateResponse</a></code>

Methods:

- <code title="post /actions/purchase/esims">client.actions.purchase.<a href="./src/resources/actions/purchase.ts">create</a>({ ...params }) -> PurchaseCreateResponse</code>

## Register

Types:

- <code><a href="./src/resources/actions/register.ts">RegisterCreateResponse</a></code>

Methods:

- <code title="post /actions/register/sim_cards">client.actions.register.<a href="./src/resources/actions/register.ts">create</a>({ ...params }) -> RegisterCreateResponse</code>

# Addresses

Types:

- <code><a href="./src/resources/addresses/addresses.ts">Address</a></code>
- <code><a href="./src/resources/addresses/addresses.ts">AddressCreateResponse</a></code>
- <code><a href="./src/resources/addresses/addresses.ts">AddressRetrieveResponse</a></code>
- <code><a href="./src/resources/addresses/addresses.ts">AddressDeleteResponse</a></code>

Methods:

- <code title="get /addresses">client.addresses.<a href="./src/resources/addresses/addresses.ts">list</a>({ ...params }) -> AddressesDefaultFlatPagination</code>
- <code title="post /addresses">client.addresses.<a href="./src/resources/addresses/addresses.ts">create</a>({ ...params }) -> AddressCreateResponse</code>
- <code title="delete /addresses/{id}">client.addresses.<a href="./src/resources/addresses/addresses.ts">delete</a>(id) -> AddressDeleteResponse</code>
- <code title="get /addresses/{id}">client.addresses.<a href="./src/resources/addresses/addresses.ts">retrieve</a>(id) -> AddressRetrieveResponse</code>

## Actions

Types:

- <code><a href="./src/resources/addresses/actions.ts">ActionAcceptSuggestionsResponse</a></code>
- <code><a href="./src/resources/addresses/actions.ts">ActionValidateResponse</a></code>

Methods:

- <code title="post /addresses/actions/validate">client.addresses.actions.<a href="./src/resources/addresses/actions.ts">validate</a>({ ...params }) -> ActionValidateResponse</code>
- <code title="post /addresses/{id}/actions/accept_suggestions">client.addresses.actions.<a href="./src/resources/addresses/actions.ts">acceptSuggestions</a>(addressUuid, { ...params }) -> ActionAcceptSuggestionsResponse</code>

# AdvancedOrders

Types:

- <code><a href="./src/resources/advanced-orders.ts">AdvancedOrder</a></code>
- <code><a href="./src/resources/advanced-orders.ts">AdvancedOrderRequest</a></code>
- <code><a href="./src/resources/advanced-orders.ts">AdvancedOrderListResponse</a></code>

Methods:

- <code title="get /advanced_orders">client.advancedOrders.<a href="./src/resources/advanced-orders.ts">list</a>() -> AdvancedOrderListResponse</code>
- <code title="post /advanced_orders">client.advancedOrders.<a href="./src/resources/advanced-orders.ts">create</a>({ ...params }) -> AdvancedOrder</code>
- <code title="get /advanced_orders/{order_id}">client.advancedOrders.<a href="./src/resources/advanced-orders.ts">retrieve</a>(orderID) -> AdvancedOrder</code>
- <code title="patch /advanced_orders/{advanced-order-id}/requirement_group">client.advancedOrders.<a href="./src/resources/advanced-orders.ts">updateRequirementGroup</a>(advancedOrderID, { ...params }) -> AdvancedOrder</code>

# AI

Types:

- <code><a href="./src/resources/ai/ai.ts">IntRange</a></code>
- <code><a href="./src/resources/ai/ai.ts">ModelMetadata</a></code>
- <code><a href="./src/resources/ai/ai.ts">ModelsResponse</a></code>
- <code><a href="./src/resources/ai/ai.ts">SandboxesMeta</a></code>
- <code><a href="./src/resources/ai/ai.ts">AIRetrieveConversationHistoriesResponse</a></code>
- <code><a href="./src/resources/ai/ai.ts">AIRetrieveSandboxAccessResponse</a></code>
- <code><a href="./src/resources/ai/ai.ts">AIRetrieveSandboxGPUTypesResponse</a></code>
- <code><a href="./src/resources/ai/ai.ts">AISummarizeResponse</a></code>

Methods:

- <code title="post /ai/summarize">client.ai.<a href="./src/resources/ai/ai.ts">summarize</a>({ ...params }) -> AISummarizeResponse</code>
- <code title="get /ai/conversation_histories">client.ai.<a href="./src/resources/ai/ai.ts">retrieveConversationHistories</a>({ ...params }) -> AIRetrieveConversationHistoriesResponsesDefaultFlatPagination</code>
- <code title="get /ai/sandbox-access">client.ai.<a href="./src/resources/ai/ai.ts">retrieveSandboxAccess</a>() -> AIRetrieveSandboxAccessResponse</code>
- <code title="get /ai/sandbox-gpu-types">client.ai.<a href="./src/resources/ai/ai.ts">retrieveSandboxGPUTypes</a>({ ...params }) -> AIRetrieveSandboxGPUTypesResponse</code>

## Assistants

Types:

- <code><a href="./src/resources/ai/assistants/assistants.ts">ArithmeticExpression</a></code>
- <code><a href="./src/resources/ai/assistants/assistants.ts">Assistant</a></code>
- <code><a href="./src/resources/ai/assistants/assistants.ts">AssistantA2AAgent</a></code>
- <code><a href="./src/resources/ai/assistants/assistants.ts">AssistantIntegration</a></code>
- <code><a href="./src/resources/ai/assistants/assistants.ts">AssistantMcpServer</a></code>
- <code><a href="./src/resources/ai/assistants/assistants.ts">AssistantTool</a></code>
- <code><a href="./src/resources/ai/assistants/assistants.ts">AssistantsList</a></code>
- <code><a href="./src/resources/ai/assistants/assistants.ts">AudioVisualizerConfig</a></code>
- <code><a href="./src/resources/ai/assistants/assistants.ts">AuthenticationMethod</a></code>
- <code><a href="./src/resources/ai/assistants/assistants.ts">AvatarSettingsRequest</a></code>
- <code><a href="./src/resources/ai/assistants/assistants.ts">BooleanOpExpression</a></code>
- <code><a href="./src/resources/ai/assistants/assistants.ts">ComparisonExpression</a></code>
- <code><a href="./src/resources/ai/assistants/assistants.ts">ConversationFlow</a></code>
- <code><a href="./src/resources/ai/assistants/assistants.ts">ConversationFlowReq</a></code>
- <code><a href="./src/resources/ai/assistants/assistants.ts">DelegationSettings</a></code>
- <code><a href="./src/resources/ai/assistants/assistants.ts">EnabledFeatures</a></code>
- <code><a href="./src/resources/ai/assistants/assistants.ts">Expression</a></code>
- <code><a href="./src/resources/ai/assistants/assistants.ts">ExternalLlm</a></code>
- <code><a href="./src/resources/ai/assistants/assistants.ts">ExternalLlmReq</a></code>
- <code><a href="./src/resources/ai/assistants/assistants.ts">FallbackConfig</a></code>
- <code><a href="./src/resources/ai/assistants/assistants.ts">FallbackConfigReq</a></code>
- <code><a href="./src/resources/ai/assistants/assistants.ts">FlowEdge</a></code>
- <code><a href="./src/resources/ai/assistants/assistants.ts">FlowNode</a></code>
- <code><a href="./src/resources/ai/assistants/assistants.ts">FlowNodeReq</a></code>
- <code><a href="./src/resources/ai/assistants/assistants.ts">HangupTool</a></code>
- <code><a href="./src/resources/ai/assistants/assistants.ts">HangupToolParams</a></code>
- <code><a href="./src/resources/ai/assistants/assistants.ts">ImportMetadata</a></code>
- <code><a href="./src/resources/ai/assistants/assistants.ts">InferenceEmbedding</a></code>
- <code><a href="./src/resources/ai/assistants/assistants.ts">InferenceEmbeddingInterruptionSettings</a></code>
- <code><a href="./src/resources/ai/assistants/assistants.ts">InferenceEmbeddingVoiceSettings</a></code>
- <code><a href="./src/resources/ai/assistants/assistants.ts">InferenceEmbeddingWebhookToolParams</a></code>
- <code><a href="./src/resources/ai/assistants/assistants.ts">InsightSettings</a></code>
- <code><a href="./src/resources/ai/assistants/assistants.ts">MessagingSettings</a></code>
- <code><a href="./src/resources/ai/assistants/assistants.ts">NodePosition</a></code>
- <code><a href="./src/resources/ai/assistants/assistants.ts">Observability</a></code>
- <code><a href="./src/resources/ai/assistants/assistants.ts">ObservabilityReq</a></code>
- <code><a href="./src/resources/ai/assistants/assistants.ts">ObservabilityStatus</a></code>
- <code><a href="./src/resources/ai/assistants/assistants.ts">PostConversationSettings</a></code>
- <code><a href="./src/resources/ai/assistants/assistants.ts">PostConversationSettingsReq</a></code>
- <code><a href="./src/resources/ai/assistants/assistants.ts">PrivacySettings</a></code>
- <code><a href="./src/resources/ai/assistants/assistants.ts">PromptSyncStatus</a></code>
- <code><a href="./src/resources/ai/assistants/assistants.ts">RetrievalTool</a></code>
- <code><a href="./src/resources/ai/assistants/assistants.ts">SpeakNode</a></code>
- <code><a href="./src/resources/ai/assistants/assistants.ts">SpeakNodeReq</a></code>
- <code><a href="./src/resources/ai/assistants/assistants.ts">StartSpeakingPlan</a></code>
- <code><a href="./src/resources/ai/assistants/assistants.ts">TelephonySettings</a></code>
- <code><a href="./src/resources/ai/assistants/assistants.ts">TelnyxAvatarSettings</a></code>
- <code><a href="./src/resources/ai/assistants/assistants.ts">ToolNode</a></code>
- <code><a href="./src/resources/ai/assistants/assistants.ts">ToolNodeReq</a></code>
- <code><a href="./src/resources/ai/assistants/assistants.ts">TranscriptionChallenger</a></code>
- <code><a href="./src/resources/ai/assistants/assistants.ts">TranscriptionEndpointingPlan</a></code>
- <code><a href="./src/resources/ai/assistants/assistants.ts">TranscriptionFallbackModel</a></code>
- <code><a href="./src/resources/ai/assistants/assistants.ts">TranscriptionSettings</a></code>
- <code><a href="./src/resources/ai/assistants/assistants.ts">TranscriptionSettingsConfig</a></code>
- <code><a href="./src/resources/ai/assistants/assistants.ts">TransferTool</a></code>
- <code><a href="./src/resources/ai/assistants/assistants.ts">VoiceSettings</a></code>
- <code><a href="./src/resources/ai/assistants/assistants.ts">WebhookTool</a></code>
- <code><a href="./src/resources/ai/assistants/assistants.ts">WebsocketSettings</a></code>
- <code><a href="./src/resources/ai/assistants/assistants.ts">WidgetSettings</a></code>
- <code><a href="./src/resources/ai/assistants/assistants.ts">AssistantDeleteResponse</a></code>
- <code><a href="./src/resources/ai/assistants/assistants.ts">AssistantChatResponse</a></code>
- <code><a href="./src/resources/ai/assistants/assistants.ts">AssistantGetTexmlResponse</a></code>
- <code><a href="./src/resources/ai/assistants/assistants.ts">AssistantSendSMSResponse</a></code>
- <code><a href="./src/resources/ai/assistants/assistants.ts">AssistantWhatsappResponse</a></code>

Methods:

- <code title="get /ai/assistants">client.ai.assistants.<a href="./src/resources/ai/assistants/assistants.ts">list</a>() -> AssistantsList</code>
- <code title="post /ai/assistants">client.ai.assistants.<a href="./src/resources/ai/assistants/assistants.ts">create</a>({ ...params }) -> InferenceEmbedding</code>
- <code title="post /ai/assistants/import">client.ai.assistants.<a href="./src/resources/ai/assistants/assistants.ts">imports</a>({ ...params }) -> AssistantsList</code>
- <code title="delete /ai/assistants/{assistant_id}">client.ai.assistants.<a href="./src/resources/ai/assistants/assistants.ts">delete</a>(assistantID, { ...params }) -> AssistantDeleteResponse</code>
- <code title="get /ai/assistants/{assistant_id}">client.ai.assistants.<a href="./src/resources/ai/assistants/assistants.ts">retrieve</a>(assistantID, { ...params }) -> InferenceEmbedding</code>
- <code title="post /ai/assistants/{assistant_id}">client.ai.assistants.<a href="./src/resources/ai/assistants/assistants.ts">update</a>(assistantID, { ...params }) -> InferenceEmbedding</code>
- <code title="post /ai/assistants/{assistant_id}/chat">client.ai.assistants.<a href="./src/resources/ai/assistants/assistants.ts">chat</a>(assistantID, { ...params }) -> AssistantChatResponse</code>
- <code title="post /ai/assistants/{assistant_id}/clone">client.ai.assistants.<a href="./src/resources/ai/assistants/assistants.ts">clone</a>(assistantID, { ...params }) -> InferenceEmbedding</code>
- <code title="get /ai/assistants/{assistant_id}/texml">client.ai.assistants.<a href="./src/resources/ai/assistants/assistants.ts">getTexml</a>(assistantID) -> string</code>
- <code title="post /ai/assistants/{assistant_id}/chat/sms">client.ai.assistants.<a href="./src/resources/ai/assistants/assistants.ts">sendSMS</a>(assistantID, { ...params }) -> AssistantSendSMSResponse</code>
- <code title="post /ai/assistants/{assistant_id}/chat/whatsapp">client.ai.assistants.<a href="./src/resources/ai/assistants/assistants.ts">whatsapp</a>(assistantID, { ...params }) -> AssistantWhatsappResponse</code>
- <code title="post /ai/assistants/{assistant_id}/restore">client.ai.assistants.<a href="./src/resources/ai/assistants/assistants.ts">restore</a>(assistantID) -> InferenceEmbedding</code>

### Tests

Types:

- <code><a href="./src/resources/ai/assistants/tests/tests.ts">AssistantTest</a></code>
- <code><a href="./src/resources/ai/assistants/tests/tests.ts">TelnyxConversationChannel</a></code>

Methods:

- <code title="get /ai/assistants/tests">client.ai.assistants.tests.<a href="./src/resources/ai/assistants/tests/tests.ts">list</a>({ ...params }) -> AssistantTestsDefaultFlatPagination</code>
- <code title="post /ai/assistants/tests">client.ai.assistants.tests.<a href="./src/resources/ai/assistants/tests/tests.ts">create</a>({ ...params }) -> AssistantTest</code>
- <code title="delete /ai/assistants/tests/{test_id}">client.ai.assistants.tests.<a href="./src/resources/ai/assistants/tests/tests.ts">delete</a>(testID) -> void</code>
- <code title="get /ai/assistants/tests/{test_id}">client.ai.assistants.tests.<a href="./src/resources/ai/assistants/tests/tests.ts">retrieve</a>(testID) -> AssistantTest</code>
- <code title="put /ai/assistants/tests/{test_id}">client.ai.assistants.tests.<a href="./src/resources/ai/assistants/tests/tests.ts">update</a>(testID, { ...params }) -> AssistantTest</code>

#### TestSuites

Types:

- <code><a href="./src/resources/ai/assistants/tests/test-suites/test-suites.ts">TestSuiteListResponse</a></code>

Methods:

- <code title="get /ai/assistants/tests/test-suites">client.ai.assistants.tests.testSuites.<a href="./src/resources/ai/assistants/tests/test-suites/test-suites.ts">list</a>() -> TestSuiteListResponse</code>

##### Runs

Types:

- <code><a href="./src/resources/ai/assistants/tests/test-suites/runs.ts">Meta</a></code>
- <code><a href="./src/resources/ai/assistants/tests/test-suites/runs.ts">PaginatedTestRunList</a></code>
- <code><a href="./src/resources/ai/assistants/tests/test-suites/runs.ts">RunTriggerResponse</a></code>

Methods:

- <code title="get /ai/assistants/tests/test-suites/{suite_name}/runs">client.ai.assistants.tests.testSuites.runs.<a href="./src/resources/ai/assistants/tests/test-suites/runs.ts">list</a>(suiteName, { ...params }) -> TestRunResponsesDefaultFlatPagination</code>
- <code title="post /ai/assistants/tests/test-suites/{suite_name}/runs">client.ai.assistants.tests.testSuites.runs.<a href="./src/resources/ai/assistants/tests/test-suites/runs.ts">trigger</a>(suiteName, { ...params }) -> RunTriggerResponse</code>

#### Runs

Types:

- <code><a href="./src/resources/ai/assistants/tests/runs.ts">TestRunDetailResult</a></code>
- <code><a href="./src/resources/ai/assistants/tests/runs.ts">TestRunResponse</a></code>
- <code><a href="./src/resources/ai/assistants/tests/runs.ts">TestStatus</a></code>

Methods:

- <code title="get /ai/assistants/tests/{test_id}/runs">client.ai.assistants.tests.runs.<a href="./src/resources/ai/assistants/tests/runs.ts">list</a>(testID, { ...params }) -> TestRunResponsesDefaultFlatPagination</code>
- <code title="post /ai/assistants/tests/{test_id}/runs">client.ai.assistants.tests.runs.<a href="./src/resources/ai/assistants/tests/runs.ts">trigger</a>(testID, { ...params }) -> TestRunResponse</code>
- <code title="get /ai/assistants/tests/{test_id}/runs/{run_id}">client.ai.assistants.tests.runs.<a href="./src/resources/ai/assistants/tests/runs.ts">retrieve</a>(runID, { ...params }) -> TestRunResponse</code>

### CanaryDeploys

Types:

- <code><a href="./src/resources/ai/assistants/canary-deploys.ts">CanaryDeploy</a></code>
- <code><a href="./src/resources/ai/assistants/canary-deploys.ts">CanaryDeployResponse</a></code>
- <code><a href="./src/resources/ai/assistants/canary-deploys.ts">Clause</a></code>
- <code><a href="./src/resources/ai/assistants/canary-deploys.ts">RolloutSlot</a></code>
- <code><a href="./src/resources/ai/assistants/canary-deploys.ts">RuleInput</a></code>
- <code><a href="./src/resources/ai/assistants/canary-deploys.ts">RuleOutput</a></code>
- <code><a href="./src/resources/ai/assistants/canary-deploys.ts">Serve</a></code>

Methods:

- <code title="delete /ai/assistants/{assistant_id}/canary-deploys">client.ai.assistants.canaryDeploys.<a href="./src/resources/ai/assistants/canary-deploys.ts">delete</a>(assistantID) -> void</code>
- <code title="get /ai/assistants/{assistant_id}/canary-deploys">client.ai.assistants.canaryDeploys.<a href="./src/resources/ai/assistants/canary-deploys.ts">retrieve</a>(assistantID) -> CanaryDeployResponse</code>
- <code title="post /ai/assistants/{assistant_id}/canary-deploys">client.ai.assistants.canaryDeploys.<a href="./src/resources/ai/assistants/canary-deploys.ts">create</a>(assistantID, { ...params }) -> CanaryDeployResponse</code>
- <code title="put /ai/assistants/{assistant_id}/canary-deploys">client.ai.assistants.canaryDeploys.<a href="./src/resources/ai/assistants/canary-deploys.ts">update</a>(assistantID, { ...params }) -> CanaryDeployResponse</code>

### ScheduledEvents

Types:

- <code><a href="./src/resources/ai/assistants/scheduled-events.ts">ConversationChannelType</a></code>
- <code><a href="./src/resources/ai/assistants/scheduled-events.ts">EventStatus</a></code>
- <code><a href="./src/resources/ai/assistants/scheduled-events.ts">ScheduledCallSettings</a></code>
- <code><a href="./src/resources/ai/assistants/scheduled-events.ts">ScheduledEventResponse</a></code>
- <code><a href="./src/resources/ai/assistants/scheduled-events.ts">ScheduledPhoneCallEventResponse</a></code>
- <code><a href="./src/resources/ai/assistants/scheduled-events.ts">ScheduledSMSEventResponse</a></code>
- <code><a href="./src/resources/ai/assistants/scheduled-events.ts">SipRegion</a></code>
- <code><a href="./src/resources/ai/assistants/scheduled-events.ts">ScheduledEventListResponse</a></code>

Methods:

- <code title="get /ai/assistants/{assistant_id}/scheduled_events">client.ai.assistants.scheduledEvents.<a href="./src/resources/ai/assistants/scheduled-events.ts">list</a>(assistantID, { ...params }) -> ScheduledEventListResponsesDefaultFlatPagination</code>
- <code title="post /ai/assistants/{assistant_id}/scheduled_events">client.ai.assistants.scheduledEvents.<a href="./src/resources/ai/assistants/scheduled-events.ts">create</a>(assistantID, { ...params }) -> ScheduledEventResponse</code>
- <code title="delete /ai/assistants/{assistant_id}/scheduled_events/{event_id}">client.ai.assistants.scheduledEvents.<a href="./src/resources/ai/assistants/scheduled-events.ts">delete</a>(eventID, { ...params }) -> void</code>
- <code title="get /ai/assistants/{assistant_id}/scheduled_events/{event_id}">client.ai.assistants.scheduledEvents.<a href="./src/resources/ai/assistants/scheduled-events.ts">retrieve</a>(eventID, { ...params }) -> ScheduledEventResponse</code>

### Tools

Types:

- <code><a href="./src/resources/ai/assistants/tools.ts">ToolAddResponse</a></code>
- <code><a href="./src/resources/ai/assistants/tools.ts">ToolRemoveResponse</a></code>
- <code><a href="./src/resources/ai/assistants/tools.ts">ToolTestResponse</a></code>

Methods:

- <code title="post /ai/assistants/{assistant_id}/tools/{tool_id}/test">client.ai.assistants.tools.<a href="./src/resources/ai/assistants/tools.ts">test</a>(toolID, { ...params }) -> ToolTestResponse</code>
- <code title="delete /ai/assistants/{assistant_id}/tools/{tool_id}">client.ai.assistants.tools.<a href="./src/resources/ai/assistants/tools.ts">remove</a>(toolID, { ...params }) -> unknown</code>
- <code title="put /ai/assistants/{assistant_id}/tools/{tool_id}">client.ai.assistants.tools.<a href="./src/resources/ai/assistants/tools.ts">add</a>(toolID, { ...params }) -> unknown</code>

### Versions

Types:

- <code><a href="./src/resources/ai/assistants/versions.ts">UpdateAssistant</a></code>

Methods:

- <code title="get /ai/assistants/{assistant_id}/versions">client.ai.assistants.versions.<a href="./src/resources/ai/assistants/versions.ts">list</a>(assistantID) -> AssistantsList</code>
- <code title="delete /ai/assistants/{assistant_id}/versions/{version_id}">client.ai.assistants.versions.<a href="./src/resources/ai/assistants/versions.ts">delete</a>(versionID, { ...params }) -> void</code>
- <code title="get /ai/assistants/{assistant_id}/versions/{version_id}">client.ai.assistants.versions.<a href="./src/resources/ai/assistants/versions.ts">retrieve</a>(versionID, { ...params }) -> InferenceEmbedding</code>
- <code title="post /ai/assistants/{assistant_id}/versions/{version_id}">client.ai.assistants.versions.<a href="./src/resources/ai/assistants/versions.ts">update</a>(versionID, { ...params }) -> InferenceEmbedding</code>
- <code title="post /ai/assistants/{assistant_id}/versions/{version_id}/promote">client.ai.assistants.versions.<a href="./src/resources/ai/assistants/versions.ts">promote</a>(versionID, { ...params }) -> InferenceEmbedding</code>

### Tags

Types:

- <code><a href="./src/resources/ai/assistants/tags.ts">TagsResponse</a></code>

Methods:

- <code title="get /ai/assistants/tags">client.ai.assistants.tags.<a href="./src/resources/ai/assistants/tags.ts">list</a>() -> TagsResponse</code>
- <code title="post /ai/assistants/{assistant_id}/tags">client.ai.assistants.tags.<a href="./src/resources/ai/assistants/tags.ts">add</a>(assistantID, { ...params }) -> TagsResponse</code>
- <code title="delete /ai/assistants/{assistant_id}/tags/{tag}">client.ai.assistants.tags.<a href="./src/resources/ai/assistants/tags.ts">remove</a>(tag, { ...params }) -> TagsResponse</code>

### Instructions

Types:

- <code><a href="./src/resources/ai/assistants/instructions.ts">InstructionEnhanceResponse</a></code>

Methods:

- <code title="post /ai/assistants/{assistant_id}/instructions/enhance">client.ai.assistants.instructions.<a href="./src/resources/ai/assistants/instructions.ts">enhance</a>(assistantID, { ...params }) -> string</code>

### Deleted

Types:

- <code><a href="./src/resources/ai/assistants/deleted.ts">DeletedAssistant</a></code>
- <code><a href="./src/resources/ai/assistants/deleted.ts">InferenceEmbeddingMeta</a></code>

Methods:

- <code title="get /ai/assistants/deleted">client.ai.assistants.deleted.<a href="./src/resources/ai/assistants/deleted.ts">list</a>({ ...params }) -> DeletedAssistantsDefaultFlatPagination</code>
- <code title="get /ai/assistants/{assistant_id}/deleted">client.ai.assistants.deleted.<a href="./src/resources/ai/assistants/deleted.ts">get</a>(assistantID) -> DeletedAssistant</code>

## Audio

Types:

- <code><a href="./src/resources/ai/audio.ts">AudioTranscriptionResponseWord</a></code>
- <code><a href="./src/resources/ai/audio.ts">AudioTranscribeResponse</a></code>

Methods:

- <code title="post /ai/audio/transcriptions">client.ai.audio.<a href="./src/resources/ai/audio.ts">transcribe</a>({ ...params }) -> AudioTranscribeResponse</code>

## Chat

Types:

- <code><a href="./src/resources/ai/chat.ts">BucketIDs</a></code>
- <code><a href="./src/resources/ai/chat.ts">ChatCompletionRequest</a></code>

## Clusters

Types:

- <code><a href="./src/resources/ai/clusters.ts">RecursiveCluster</a></code>
- <code><a href="./src/resources/ai/clusters.ts">ClusterRetrieveResponse</a></code>
- <code><a href="./src/resources/ai/clusters.ts">ClusterListResponse</a></code>
- <code><a href="./src/resources/ai/clusters.ts">ClusterComputeResponse</a></code>

Methods:

- <code title="get /ai/clusters">client.ai.clusters.<a href="./src/resources/ai/clusters.ts">list</a>({ ...params }) -> ClusterListResponsesDefaultFlatPagination</code>
- <code title="post /ai/clusters">client.ai.clusters.<a href="./src/resources/ai/clusters.ts">compute</a>({ ...params }) -> ClusterComputeResponse</code>
- <code title="delete /ai/clusters/{task_id}">client.ai.clusters.<a href="./src/resources/ai/clusters.ts">delete</a>(taskID) -> void</code>
- <code title="get /ai/clusters/{task_id}">client.ai.clusters.<a href="./src/resources/ai/clusters.ts">retrieve</a>(taskID, { ...params }) -> ClusterRetrieveResponse</code>
- <code title="get /ai/clusters/{task_id}/graph">client.ai.clusters.<a href="./src/resources/ai/clusters.ts">fetchGraph</a>(taskID, { ...params }) -> Response</code>

## Collections

Types:

- <code><a href="./src/resources/ai/collections/collections.ts">Collection</a></code>
- <code><a href="./src/resources/ai/collections/collections.ts">CollectionEnvelope</a></code>

Methods:

- <code title="get /ai/collections/{uuid}">client.ai.collections.<a href="./src/resources/ai/collections/collections.ts">retrieveByID</a>(uuid) -> CollectionEnvelope</code>
- <code title="get /ai/collections">client.ai.collections.<a href="./src/resources/ai/collections/collections.ts">list</a>({ ...params }) -> CollectionsDefaultFlatPagination</code>
- <code title="post /ai/collections">client.ai.collections.<a href="./src/resources/ai/collections/collections.ts">create</a>({ ...params }) -> CollectionEnvelope</code>
- <code title="get /ai/collections/slug/{slug}">client.ai.collections.<a href="./src/resources/ai/collections/collections.ts">retrieve</a>(slug) -> CollectionEnvelope</code>
- <code title="delete /ai/collections/{uuid}">client.ai.collections.<a href="./src/resources/ai/collections/collections.ts">delete</a>(uuid) -> void</code>
- <code title="patch /ai/collections/{uuid}">client.ai.collections.<a href="./src/resources/ai/collections/collections.ts">update</a>(uuid, { ...params }) -> CollectionEnvelope</code>

### Settings

Types:

- <code><a href="./src/resources/ai/collections/settings.ts">RetrievalSettings</a></code>
- <code><a href="./src/resources/ai/collections/settings.ts">RetrievalSettingsWrapper</a></code>
- <code><a href="./src/resources/ai/collections/settings.ts">SettingsEnvelope</a></code>
- <code><a href="./src/resources/ai/collections/settings.ts">SettingsRequest</a></code>

Methods:

- <code title="get /ai/collections/{uuid}/settings">client.ai.collections.settings.<a href="./src/resources/ai/collections/settings.ts">list</a>(uuid) -> SettingsEnvelope</code>
- <code title="patch /ai/collections/{uuid}/settings">client.ai.collections.settings.<a href="./src/resources/ai/collections/settings.ts">patchAll</a>(uuid, { ...params }) -> SettingsEnvelope</code>
- <code title="put /ai/collections/{uuid}/settings">client.ai.collections.settings.<a href="./src/resources/ai/collections/settings.ts">create</a>(uuid, { ...params }) -> SettingsEnvelope</code>

### Sources

Types:

- <code><a href="./src/resources/ai/collections/sources.ts">CollectionsSource</a></code>
- <code><a href="./src/resources/ai/collections/sources.ts">Source</a></code>
- <code><a href="./src/resources/ai/collections/sources.ts">SourceRequest</a></code>
- <code><a href="./src/resources/ai/collections/sources.ts">SourceType</a></code>
- <code><a href="./src/resources/ai/collections/sources.ts">SourceCreateResponse</a></code>
- <code><a href="./src/resources/ai/collections/sources.ts">SourceListResponse</a></code>
- <code><a href="./src/resources/ai/collections/sources.ts">SourceReplaceResponse</a></code>

Methods:

- <code title="get /ai/collections/{uuid}/sources">client.ai.collections.sources.<a href="./src/resources/ai/collections/sources.ts">list</a>(uuid) -> SourceListResponse</code>
- <code title="post /ai/collections/{uuid}/sources">client.ai.collections.sources.<a href="./src/resources/ai/collections/sources.ts">create</a>(uuid, { ...params }) -> SourceCreateResponse</code>
- <code title="put /ai/collections/{uuid}/sources">client.ai.collections.sources.<a href="./src/resources/ai/collections/sources.ts">replace</a>(uuid, { ...params }) -> SourceReplaceResponse</code>
- <code title="delete /ai/collections/{uuid}/sources/{sourceId}">client.ai.collections.sources.<a href="./src/resources/ai/collections/sources.ts">delete</a>(sourceID, { ...params }) -> void</code>

## Conversations

Types:

- <code><a href="./src/resources/ai/conversations/conversations.ts">Conversation</a></code>
- <code><a href="./src/resources/ai/conversations/conversations.ts">ConversationRetrieveResponse</a></code>
- <code><a href="./src/resources/ai/conversations/conversations.ts">ConversationUpdateResponse</a></code>
- <code><a href="./src/resources/ai/conversations/conversations.ts">ConversationListResponse</a></code>
- <code><a href="./src/resources/ai/conversations/conversations.ts">ConversationRetrieveConversationsInsightsResponse</a></code>

Methods:

- <code title="get /ai/conversations">client.ai.conversations.<a href="./src/resources/ai/conversations/conversations.ts">list</a>({ ...params }) -> ConversationListResponse</code>
- <code title="post /ai/conversations">client.ai.conversations.<a href="./src/resources/ai/conversations/conversations.ts">create</a>({ ...params }) -> Conversation</code>
- <code title="delete /ai/conversations/{conversation_id}">client.ai.conversations.<a href="./src/resources/ai/conversations/conversations.ts">delete</a>(conversationID) -> void</code>
- <code title="get /ai/conversations/{conversation_id}">client.ai.conversations.<a href="./src/resources/ai/conversations/conversations.ts">retrieve</a>(conversationID) -> ConversationRetrieveResponse</code>
- <code title="put /ai/conversations/{conversation_id}">client.ai.conversations.<a href="./src/resources/ai/conversations/conversations.ts">update</a>(conversationID, { ...params }) -> ConversationUpdateResponse</code>
- <code title="get /ai/conversations/{conversation_id}/conversations-insights">client.ai.conversations.<a href="./src/resources/ai/conversations/conversations.ts">retrieveConversationsInsights</a>(conversationID) -> ConversationRetrieveConversationsInsightsResponse</code>
- <code title="post /ai/conversations/{conversation_id}/message">client.ai.conversations.<a href="./src/resources/ai/conversations/conversations.ts">addMessage</a>(conversationID, { ...params }) -> void</code>
- <code title="delete /ai/conversations/{conversation_id}/conversations-insights/{insight_id}">client.ai.conversations.<a href="./src/resources/ai/conversations/conversations.ts">deleteDelete</a>(insightID, { ...params }) -> void</code>

### InsightGroups

Types:

- <code><a href="./src/resources/ai/conversations/insight-groups/insight-groups.ts">InsightTemplateGroup</a></code>
- <code><a href="./src/resources/ai/conversations/insight-groups/insight-groups.ts">InsightTemplateGroupDetail</a></code>

Methods:

- <code title="get /ai/conversations/insight-groups">client.ai.conversations.insightGroups.<a href="./src/resources/ai/conversations/insight-groups/insight-groups.ts">retrieveInsightGroups</a>({ ...params }) -> InsightTemplateGroupsDefaultFlatPagination</code>
- <code title="post /ai/conversations/insight-groups">client.ai.conversations.insightGroups.<a href="./src/resources/ai/conversations/insight-groups/insight-groups.ts">insightGroups</a>({ ...params }) -> InsightTemplateGroupDetail</code>
- <code title="delete /ai/conversations/insight-groups/{group_id}">client.ai.conversations.insightGroups.<a href="./src/resources/ai/conversations/insight-groups/insight-groups.ts">delete</a>(groupID) -> void</code>
- <code title="get /ai/conversations/insight-groups/{group_id}">client.ai.conversations.insightGroups.<a href="./src/resources/ai/conversations/insight-groups/insight-groups.ts">retrieve</a>(groupID) -> InsightTemplateGroupDetail</code>
- <code title="put /ai/conversations/insight-groups/{group_id}">client.ai.conversations.insightGroups.<a href="./src/resources/ai/conversations/insight-groups/insight-groups.ts">update</a>(groupID, { ...params }) -> InsightTemplateGroupDetail</code>

#### Insights

Methods:

- <code title="post /ai/conversations/insight-groups/{group_id}/insights/{insight_id}/assign">client.ai.conversations.insightGroups.insights.<a href="./src/resources/ai/conversations/insight-groups/insights.ts">assign</a>(insightID, { ...params }) -> void</code>
- <code title="delete /ai/conversations/insight-groups/{group_id}/insights/{insight_id}/unassign">client.ai.conversations.insightGroups.insights.<a href="./src/resources/ai/conversations/insight-groups/insights.ts">deleteUnassign</a>(insightID, { ...params }) -> void</code>

### Insights

Types:

- <code><a href="./src/resources/ai/conversations/insights.ts">InsightTemplate</a></code>
- <code><a href="./src/resources/ai/conversations/insights.ts">InsightTemplateDetail</a></code>

Methods:

- <code title="get /ai/conversations/insights">client.ai.conversations.insights.<a href="./src/resources/ai/conversations/insights.ts">list</a>({ ...params }) -> InsightTemplatesDefaultFlatPagination</code>
- <code title="post /ai/conversations/insights">client.ai.conversations.insights.<a href="./src/resources/ai/conversations/insights.ts">create</a>({ ...params }) -> InsightTemplateDetail</code>
- <code title="delete /ai/conversations/insights/{insight_id}">client.ai.conversations.insights.<a href="./src/resources/ai/conversations/insights.ts">delete</a>(insightID) -> void</code>
- <code title="get /ai/conversations/insights/{insight_id}">client.ai.conversations.insights.<a href="./src/resources/ai/conversations/insights.ts">retrieve</a>(insightID) -> InsightTemplateDetail</code>
- <code title="put /ai/conversations/insights/{insight_id}">client.ai.conversations.insights.<a href="./src/resources/ai/conversations/insights.ts">update</a>(insightID, { ...params }) -> InsightTemplateDetail</code>

### Messages

Types:

- <code><a href="./src/resources/ai/conversations/messages.ts">MessageListResponse</a></code>

Methods:

- <code title="get /ai/conversations/{conversation_id}/messages">client.ai.conversations.messages.<a href="./src/resources/ai/conversations/messages.ts">list</a>(conversationID, { ...params }) -> MessageListResponsesDefaultFlatPagination</code>

### ConversationInsights

Types:

- <code><a href="./src/resources/ai/conversations/conversation-insights.ts">ConversationInsightRetrieveAggregatesResponse</a></code>

Methods:

- <code title="get /ai/conversations/conversation-insights/aggregates">client.ai.conversations.conversationInsights.<a href="./src/resources/ai/conversations/conversation-insights.ts">retrieveAggregates</a>({ ...params }) -> ConversationInsightRetrieveAggregatesResponse</code>

### Quality

Types:

- <code><a href="./src/resources/ai/conversations/quality.ts">ConversationQuality</a></code>
- <code><a href="./src/resources/ai/conversations/quality.ts">QualityGetResponse</a></code>

Methods:

- <code title="get /ai/conversations/quality">client.ai.conversations.quality.<a href="./src/resources/ai/conversations/quality.ts">list</a>({ ...params }) -> ConversationQualitiesDefaultFlatPagination</code>
- <code title="get /ai/conversations/{conversation_id}/quality">client.ai.conversations.quality.<a href="./src/resources/ai/conversations/quality.ts">get</a>(conversationID) -> QualityGetResponse</code>

## Embeddings

Types:

- <code><a href="./src/resources/ai/embeddings/embeddings.ts">BackgroundTaskStatus</a></code>
- <code><a href="./src/resources/ai/embeddings/embeddings.ts">EmbeddingResponse</a></code>
- <code><a href="./src/resources/ai/embeddings/embeddings.ts">EmbeddingRetrieveResponse</a></code>
- <code><a href="./src/resources/ai/embeddings/embeddings.ts">EmbeddingListResponse</a></code>
- <code><a href="./src/resources/ai/embeddings/embeddings.ts">EmbeddingSimilaritySearchResponse</a></code>

Methods:

- <code title="get /ai/embeddings">client.ai.embeddings.<a href="./src/resources/ai/embeddings/embeddings.ts">list</a>({ ...params }) -> EmbeddingListResponse</code>
- <code title="post /ai/embeddings">client.ai.embeddings.<a href="./src/resources/ai/embeddings/embeddings.ts">create</a>({ ...params }) -> EmbeddingResponse</code>
- <code title="post /ai/embeddings/similarity-search">client.ai.embeddings.<a href="./src/resources/ai/embeddings/embeddings.ts">similaritySearch</a>({ ...params }) -> EmbeddingSimilaritySearchResponse</code>
- <code title="post /ai/embeddings/url">client.ai.embeddings.<a href="./src/resources/ai/embeddings/embeddings.ts">url</a>({ ...params }) -> EmbeddingResponse</code>
- <code title="get /ai/embeddings/{task_id}">client.ai.embeddings.<a href="./src/resources/ai/embeddings/embeddings.ts">retrieve</a>(taskID) -> EmbeddingRetrieveResponse</code>

### Buckets

Types:

- <code><a href="./src/resources/ai/embeddings/buckets.ts">BucketRetrieveResponse</a></code>
- <code><a href="./src/resources/ai/embeddings/buckets.ts">BucketListResponse</a></code>

Methods:

- <code title="get /ai/embeddings/buckets">client.ai.embeddings.buckets.<a href="./src/resources/ai/embeddings/buckets.ts">list</a>() -> BucketListResponse</code>
- <code title="delete /ai/embeddings/buckets/{bucket_name}">client.ai.embeddings.buckets.<a href="./src/resources/ai/embeddings/buckets.ts">delete</a>(bucketName) -> void</code>
- <code title="get /ai/embeddings/buckets/{bucket_name}">client.ai.embeddings.buckets.<a href="./src/resources/ai/embeddings/buckets.ts">retrieve</a>(bucketName) -> BucketRetrieveResponse</code>

## Integrations

Types:

- <code><a href="./src/resources/ai/integrations/integrations.ts">Integration</a></code>
- <code><a href="./src/resources/ai/integrations/integrations.ts">IntegrationListResponse</a></code>

Methods:

- <code title="get /ai/integrations">client.ai.integrations.<a href="./src/resources/ai/integrations/integrations.ts">list</a>() -> IntegrationListResponse</code>
- <code title="get /ai/integrations/{integration_id}">client.ai.integrations.<a href="./src/resources/ai/integrations/integrations.ts">retrieve</a>(integrationID) -> Integration</code>

### Connections

Types:

- <code><a href="./src/resources/ai/integrations/connections.ts">IntegrationConnection</a></code>
- <code><a href="./src/resources/ai/integrations/connections.ts">ConnectionRetrieveResponse</a></code>
- <code><a href="./src/resources/ai/integrations/connections.ts">ConnectionListResponse</a></code>

Methods:

- <code title="get /ai/integrations/connections">client.ai.integrations.connections.<a href="./src/resources/ai/integrations/connections.ts">list</a>() -> ConnectionListResponse</code>
- <code title="delete /ai/integrations/connections/{user_connection_id}">client.ai.integrations.connections.<a href="./src/resources/ai/integrations/connections.ts">delete</a>(userConnectionID) -> void</code>
- <code title="get /ai/integrations/connections/{user_connection_id}">client.ai.integrations.connections.<a href="./src/resources/ai/integrations/connections.ts">retrieve</a>(userConnectionID) -> ConnectionRetrieveResponse</code>

## McpServers

Types:

- <code><a href="./src/resources/ai/mcp-servers.ts">McpServer</a></code>
- <code><a href="./src/resources/ai/mcp-servers.ts">McpStoreFieldMapping</a></code>

Methods:

- <code title="get /ai/mcp_servers">client.ai.mcpServers.<a href="./src/resources/ai/mcp-servers.ts">list</a>({ ...params }) -> McpServersDefaultFlatPaginationTopLevelArray</code>
- <code title="post /ai/mcp_servers">client.ai.mcpServers.<a href="./src/resources/ai/mcp-servers.ts">create</a>({ ...params }) -> McpServer</code>
- <code title="delete /ai/mcp_servers/{mcp_server_id}">client.ai.mcpServers.<a href="./src/resources/ai/mcp-servers.ts">delete</a>(mcpServerID) -> void</code>
- <code title="get /ai/mcp_servers/{mcp_server_id}">client.ai.mcpServers.<a href="./src/resources/ai/mcp-servers.ts">retrieve</a>(mcpServerID) -> McpServer</code>
- <code title="put /ai/mcp_servers/{mcp_server_id}">client.ai.mcpServers.<a href="./src/resources/ai/mcp-servers.ts">update</a>(mcpServerID, { ...params }) -> McpServer</code>

## Missions

Types:

- <code><a href="./src/resources/ai/missions/missions.ts">EventsListResponse</a></code>
- <code><a href="./src/resources/ai/missions/missions.ts">ExecutionMode</a></code>
- <code><a href="./src/resources/ai/missions/missions.ts">InferenceMissionsMeta</a></code>
- <code><a href="./src/resources/ai/missions/missions.ts">MissionData</a></code>
- <code><a href="./src/resources/ai/missions/missions.ts">MissionResponse</a></code>
- <code><a href="./src/resources/ai/missions/missions.ts">MissionCloneMissionResponse</a></code>

Methods:

- <code title="get /ai/missions">client.ai.missions.<a href="./src/resources/ai/missions/missions.ts">list</a>({ ...params }) -> MissionDataDefaultFlatPagination</code>
- <code title="post /ai/missions">client.ai.missions.<a href="./src/resources/ai/missions/missions.ts">create</a>({ ...params }) -> MissionResponse</code>
- <code title="get /ai/missions/{mission_id}">client.ai.missions.<a href="./src/resources/ai/missions/missions.ts">retrieve</a>(missionID) -> MissionResponse</code>
- <code title="get /ai/missions/events">client.ai.missions.<a href="./src/resources/ai/missions/missions.ts">listEvents</a>({ ...params }) -> EventDataDefaultFlatPagination</code>
- <code title="delete /ai/missions/{mission_id}">client.ai.missions.<a href="./src/resources/ai/missions/missions.ts">deleteMission</a>(missionID) -> void</code>
- <code title="put /ai/missions/{mission_id}">client.ai.missions.<a href="./src/resources/ai/missions/missions.ts">updateMission</a>(missionID, { ...params }) -> MissionResponse</code>
- <code title="post /ai/missions/{mission_id}/clone">client.ai.missions.<a href="./src/resources/ai/missions/missions.ts">cloneMission</a>(missionID) -> unknown</code>

### Runs

Types:

- <code><a href="./src/resources/ai/missions/runs/runs.ts">MissionRunData</a></code>
- <code><a href="./src/resources/ai/missions/runs/runs.ts">MissionRunResponse</a></code>
- <code><a href="./src/resources/ai/missions/runs/runs.ts">MissionRunsListResponse</a></code>
- <code><a href="./src/resources/ai/missions/runs/runs.ts">RunStatus</a></code>

Methods:

- <code title="get /ai/missions/{mission_id}/runs">client.ai.missions.runs.<a href="./src/resources/ai/missions/runs/runs.ts">list</a>(missionID, { ...params }) -> MissionRunDataDefaultFlatPagination</code>
- <code title="post /ai/missions/{mission_id}/runs">client.ai.missions.runs.<a href="./src/resources/ai/missions/runs/runs.ts">create</a>(missionID, { ...params }) -> MissionRunResponse</code>
- <code title="get /ai/missions/{mission_id}/runs/{run_id}">client.ai.missions.runs.<a href="./src/resources/ai/missions/runs/runs.ts">retrieve</a>(runID, { ...params }) -> MissionRunResponse</code>
- <code title="patch /ai/missions/{mission_id}/runs/{run_id}">client.ai.missions.runs.<a href="./src/resources/ai/missions/runs/runs.ts">update</a>(runID, { ...params }) -> MissionRunResponse</code>
- <code title="get /ai/missions/runs">client.ai.missions.runs.<a href="./src/resources/ai/missions/runs/runs.ts">listRuns</a>({ ...params }) -> MissionRunDataDefaultFlatPagination</code>
- <code title="post /ai/missions/{mission_id}/runs/{run_id}/cancel">client.ai.missions.runs.<a href="./src/resources/ai/missions/runs/runs.ts">cancelRun</a>(runID, { ...params }) -> MissionRunResponse</code>
- <code title="post /ai/missions/{mission_id}/runs/{run_id}/pause">client.ai.missions.runs.<a href="./src/resources/ai/missions/runs/runs.ts">pauseRun</a>(runID, { ...params }) -> MissionRunResponse</code>
- <code title="post /ai/missions/{mission_id}/runs/{run_id}/resume">client.ai.missions.runs.<a href="./src/resources/ai/missions/runs/runs.ts">resumeRun</a>(runID, { ...params }) -> MissionRunResponse</code>

#### Events

Types:

- <code><a href="./src/resources/ai/missions/runs/events.ts">EventData</a></code>
- <code><a href="./src/resources/ai/missions/runs/events.ts">EventResponse</a></code>
- <code><a href="./src/resources/ai/missions/runs/events.ts">EventType</a></code>

Methods:

- <code title="get /ai/missions/{mission_id}/runs/{run_id}/events">client.ai.missions.runs.events.<a href="./src/resources/ai/missions/runs/events.ts">list</a>(runID, { ...params }) -> EventDataDefaultFlatPagination</code>
- <code title="post /ai/missions/{mission_id}/runs/{run_id}/events">client.ai.missions.runs.events.<a href="./src/resources/ai/missions/runs/events.ts">log</a>(runID, { ...params }) -> EventResponse</code>
- <code title="get /ai/missions/{mission_id}/runs/{run_id}/events/{event_id}">client.ai.missions.runs.events.<a href="./src/resources/ai/missions/runs/events.ts">getEventDetails</a>(eventID, { ...params }) -> EventResponse</code>

#### Plan

Types:

- <code><a href="./src/resources/ai/missions/runs/plan.ts">CreatePlanStepRequest</a></code>
- <code><a href="./src/resources/ai/missions/runs/plan.ts">PlanStepData</a></code>
- <code><a href="./src/resources/ai/missions/runs/plan.ts">PlanStepResponse</a></code>
- <code><a href="./src/resources/ai/missions/runs/plan.ts">PlanStepsCreatedResponse</a></code>
- <code><a href="./src/resources/ai/missions/runs/plan.ts">StepStatus</a></code>
- <code><a href="./src/resources/ai/missions/runs/plan.ts">PlanRetrieveResponse</a></code>

Methods:

- <code title="get /ai/missions/{mission_id}/runs/{run_id}/plan">client.ai.missions.runs.plan.<a href="./src/resources/ai/missions/runs/plan.ts">retrieve</a>(runID, { ...params }) -> PlanRetrieveResponse</code>
- <code title="post /ai/missions/{mission_id}/runs/{run_id}/plan">client.ai.missions.runs.plan.<a href="./src/resources/ai/missions/runs/plan.ts">create</a>(runID, { ...params }) -> PlanStepsCreatedResponse</code>
- <code title="patch /ai/missions/{mission_id}/runs/{run_id}/plan/steps/{step_id}">client.ai.missions.runs.plan.<a href="./src/resources/ai/missions/runs/plan.ts">updateStep</a>(stepID, { ...params }) -> PlanStepResponse</code>
- <code title="post /ai/missions/{mission_id}/runs/{run_id}/plan/steps">client.ai.missions.runs.plan.<a href="./src/resources/ai/missions/runs/plan.ts">addStepsToPlan</a>(runID, { ...params }) -> PlanStepsCreatedResponse</code>
- <code title="get /ai/missions/{mission_id}/runs/{run_id}/plan/steps/{step_id}">client.ai.missions.runs.plan.<a href="./src/resources/ai/missions/runs/plan.ts">getStepDetails</a>(stepID, { ...params }) -> PlanStepResponse</code>

#### TelnyxAgents

Types:

- <code><a href="./src/resources/ai/missions/runs/telnyx-agents.ts">TelnyxAgentData</a></code>
- <code><a href="./src/resources/ai/missions/runs/telnyx-agents.ts">TelnyxAgentListResponse</a></code>
- <code><a href="./src/resources/ai/missions/runs/telnyx-agents.ts">TelnyxAgentLinkResponse</a></code>

Methods:

- <code title="get /ai/missions/{mission_id}/runs/{run_id}/telnyx-agents">client.ai.missions.runs.telnyxAgents.<a href="./src/resources/ai/missions/runs/telnyx-agents.ts">list</a>(runID, { ...params }) -> TelnyxAgentListResponse</code>
- <code title="post /ai/missions/{mission_id}/runs/{run_id}/telnyx-agents">client.ai.missions.runs.telnyxAgents.<a href="./src/resources/ai/missions/runs/telnyx-agents.ts">link</a>(runID, { ...params }) -> TelnyxAgentLinkResponse</code>
- <code title="delete /ai/missions/{mission_id}/runs/{run_id}/telnyx-agents/{telnyx_agent_id}">client.ai.missions.runs.telnyxAgents.<a href="./src/resources/ai/missions/runs/telnyx-agents.ts">unlink</a>(telnyxAgentID, { ...params }) -> void</code>

### KnowledgeBases

Types:

- <code><a href="./src/resources/ai/missions/knowledge-bases.ts">KnowledgeBaseCreateKnowledgeBaseResponse</a></code>
- <code><a href="./src/resources/ai/missions/knowledge-bases.ts">KnowledgeBaseGetKnowledgeBaseResponse</a></code>
- <code><a href="./src/resources/ai/missions/knowledge-bases.ts">KnowledgeBaseListKnowledgeBasesResponse</a></code>
- <code><a href="./src/resources/ai/missions/knowledge-bases.ts">KnowledgeBaseUpdateKnowledgeBaseResponse</a></code>

Methods:

- <code title="get /ai/missions/{mission_id}/knowledge-bases">client.ai.missions.knowledgeBases.<a href="./src/resources/ai/missions/knowledge-bases.ts">listKnowledgeBases</a>(missionID) -> unknown</code>
- <code title="post /ai/missions/{mission_id}/knowledge-bases">client.ai.missions.knowledgeBases.<a href="./src/resources/ai/missions/knowledge-bases.ts">createKnowledgeBase</a>(missionID) -> unknown</code>
- <code title="delete /ai/missions/{mission_id}/knowledge-bases/{knowledge_base_id}">client.ai.missions.knowledgeBases.<a href="./src/resources/ai/missions/knowledge-bases.ts">deleteKnowledgeBase</a>(knowledgeBaseID, { ...params }) -> void</code>
- <code title="get /ai/missions/{mission_id}/knowledge-bases/{knowledge_base_id}">client.ai.missions.knowledgeBases.<a href="./src/resources/ai/missions/knowledge-bases.ts">getKnowledgeBase</a>(knowledgeBaseID, { ...params }) -> unknown</code>
- <code title="put /ai/missions/{mission_id}/knowledge-bases/{knowledge_base_id}">client.ai.missions.knowledgeBases.<a href="./src/resources/ai/missions/knowledge-bases.ts">updateKnowledgeBase</a>(knowledgeBaseID, { ...params }) -> unknown</code>

### McpServers

Types:

- <code><a href="./src/resources/ai/missions/mcp-servers.ts">McpServerCreateMcpServerResponse</a></code>
- <code><a href="./src/resources/ai/missions/mcp-servers.ts">McpServerGetMcpServerResponse</a></code>
- <code><a href="./src/resources/ai/missions/mcp-servers.ts">McpServerListMcpServersResponse</a></code>
- <code><a href="./src/resources/ai/missions/mcp-servers.ts">McpServerUpdateMcpServerResponse</a></code>

Methods:

- <code title="get /ai/missions/{mission_id}/mcp-servers">client.ai.missions.mcpServers.<a href="./src/resources/ai/missions/mcp-servers.ts">listMcpServers</a>(missionID) -> unknown</code>
- <code title="post /ai/missions/{mission_id}/mcp-servers">client.ai.missions.mcpServers.<a href="./src/resources/ai/missions/mcp-servers.ts">createMcpServer</a>(missionID) -> unknown</code>
- <code title="delete /ai/missions/{mission_id}/mcp-servers/{mcp_server_id}">client.ai.missions.mcpServers.<a href="./src/resources/ai/missions/mcp-servers.ts">deleteMcpServer</a>(mcpServerID, { ...params }) -> void</code>
- <code title="get /ai/missions/{mission_id}/mcp-servers/{mcp_server_id}">client.ai.missions.mcpServers.<a href="./src/resources/ai/missions/mcp-servers.ts">getMcpServer</a>(mcpServerID, { ...params }) -> unknown</code>
- <code title="put /ai/missions/{mission_id}/mcp-servers/{mcp_server_id}">client.ai.missions.mcpServers.<a href="./src/resources/ai/missions/mcp-servers.ts">updateMcpServer</a>(mcpServerID, { ...params }) -> unknown</code>

### Tools

Types:

- <code><a href="./src/resources/ai/missions/tools.ts">ToolCreateToolResponse</a></code>
- <code><a href="./src/resources/ai/missions/tools.ts">ToolGetToolResponse</a></code>
- <code><a href="./src/resources/ai/missions/tools.ts">ToolListToolsResponse</a></code>
- <code><a href="./src/resources/ai/missions/tools.ts">ToolUpdateToolResponse</a></code>

Methods:

- <code title="get /ai/missions/{mission_id}/tools">client.ai.missions.tools.<a href="./src/resources/ai/missions/tools.ts">listTools</a>(missionID) -> unknown</code>
- <code title="post /ai/missions/{mission_id}/tools">client.ai.missions.tools.<a href="./src/resources/ai/missions/tools.ts">createTool</a>(missionID) -> unknown</code>
- <code title="delete /ai/missions/{mission_id}/tools/{tool_id}">client.ai.missions.tools.<a href="./src/resources/ai/missions/tools.ts">deleteTool</a>(toolID, { ...params }) -> void</code>
- <code title="get /ai/missions/{mission_id}/tools/{tool_id}">client.ai.missions.tools.<a href="./src/resources/ai/missions/tools.ts">getTool</a>(toolID, { ...params }) -> unknown</code>
- <code title="put /ai/missions/{mission_id}/tools/{tool_id}">client.ai.missions.tools.<a href="./src/resources/ai/missions/tools.ts">updateTool</a>(toolID, { ...params }) -> unknown</code>

## OpenAI

Types:

- <code><a href="./src/resources/ai/openai/openai.ts">OpenAICreateResponseResponse</a></code>

Methods:

- <code title="get /ai/openai/models">client.ai.openai.<a href="./src/resources/ai/openai/openai.ts">listModels</a>() -> ModelsResponse</code>
- <code title="post /ai/openai/responses">client.ai.openai.<a href="./src/resources/ai/openai/openai.ts">createResponse</a>({ ...params }) -> OpenAICreateResponseResponse</code>

### Embeddings

Types:

- <code><a href="./src/resources/ai/openai/embeddings.ts">EmbeddingCreateEmbeddingsResponse</a></code>
- <code><a href="./src/resources/ai/openai/embeddings.ts">EmbeddingListEmbeddingModelsResponse</a></code>

Methods:

- <code title="post /ai/openai/embeddings">client.ai.openai.embeddings.<a href="./src/resources/ai/openai/embeddings.ts">createEmbeddings</a>({ ...params }) -> EmbeddingCreateEmbeddingsResponse</code>
- <code title="get /ai/openai/embeddings/models">client.ai.openai.embeddings.<a href="./src/resources/ai/openai/embeddings.ts">listEmbeddingModels</a>() -> EmbeddingListEmbeddingModelsResponse</code>

### Chat

Types:

- <code><a href="./src/resources/ai/openai/chat.ts">FunctionDefinition</a></code>
- <code><a href="./src/resources/ai/openai/chat.ts">ChatCreateCompletionResponse</a></code>

Methods:

- <code title="post /ai/openai/chat/completions">client.ai.openai.chat.<a href="./src/resources/ai/openai/chat.ts">createCompletion</a>({ ...params }) -> ChatCreateCompletionResponse</code>

## Tools

Types:

- <code><a href="./src/resources/ai/tools.ts">PayToolParams</a></code>
- <code><a href="./src/resources/ai/tools.ts">SharedToolResponse</a></code>
- <code><a href="./src/resources/ai/tools.ts">UpdateDynamicVariablesToolParams</a></code>
- <code><a href="./src/resources/ai/tools.ts">VisionToolParams</a></code>

Methods:

- <code title="get /ai/tools">client.ai.tools.<a href="./src/resources/ai/tools.ts">list</a>({ ...params }) -> SharedToolResponsesDefaultFlatPagination</code>
- <code title="post /ai/tools">client.ai.tools.<a href="./src/resources/ai/tools.ts">create</a>({ ...params }) -> SharedToolResponse</code>
- <code title="delete /ai/tools/{tool_id}">client.ai.tools.<a href="./src/resources/ai/tools.ts">delete</a>(toolID) -> void</code>
- <code title="get /ai/tools/{tool_id}">client.ai.tools.<a href="./src/resources/ai/tools.ts">retrieve</a>(toolID) -> SharedToolResponse</code>
- <code title="patch /ai/tools/{tool_id}">client.ai.tools.<a href="./src/resources/ai/tools.ts">update</a>(toolID, { ...params }) -> SharedToolResponse</code>

## Anthropic

### V1

Types:

- <code><a href="./src/resources/ai/anthropic/v1.ts">V1MessagesResponse</a></code>

Methods:

- <code title="post /ai/anthropic/v1/messages">client.ai.anthropic.v1.<a href="./src/resources/ai/anthropic/v1.ts">messages</a>({ ...params }) -> V1MessagesResponse</code>

## Knowledge

### Collections

Types:

- <code><a href="./src/resources/ai/knowledge/collections.ts">CollectionRetrieveDocumentsResponse</a></code>

Methods:

- <code title="get /ai/knowledge/collections/{slug}/documents">client.ai.knowledge.collections.<a href="./src/resources/ai/knowledge/collections.ts">retrieveDocuments</a>(slug, { ...params }) -> CollectionRetrieveDocumentsResponse</code>

## Typesafe

### V1

Types:

- <code><a href="./src/resources/ai/typesafe/v1.ts">V1SystemoneResponse</a></code>

Methods:

- <code title="post /ai/typesafe/v1/systemone">client.ai.typesafe.v1.<a href="./src/resources/ai/typesafe/v1.ts">systemone</a>({ ...params }) -> V1SystemoneResponse</code>

## Memory

### Namespaces

Types:

- <code><a href="./src/resources/ai/memory/namespaces/namespaces.ts">Namespace</a></code>
- <code><a href="./src/resources/ai/memory/namespaces/namespaces.ts">NamespaceCreateResponse</a></code>
- <code><a href="./src/resources/ai/memory/namespaces/namespaces.ts">NamespaceRetrieveResponse</a></code>
- <code><a href="./src/resources/ai/memory/namespaces/namespaces.ts">NamespaceListResponse</a></code>

Methods:

- <code title="get /ai/memory/namespaces/{namespace}/operations/{operation_id}">client.ai.memory.namespaces.<a href="./src/resources/ai/memory/namespaces/namespaces.ts">retrieve</a>(operationID, { ...params }) -> NamespaceRetrieveResponse</code>
- <code title="get /ai/memory/namespaces">client.ai.memory.namespaces.<a href="./src/resources/ai/memory/namespaces/namespaces.ts">list</a>() -> NamespaceListResponse</code>
- <code title="post /ai/memory/namespaces">client.ai.memory.namespaces.<a href="./src/resources/ai/memory/namespaces/namespaces.ts">create</a>({ ...params }) -> NamespaceCreateResponse</code>
- <code title="delete /ai/memory/namespaces/{namespace}">client.ai.memory.namespaces.<a href="./src/resources/ai/memory/namespaces/namespaces.ts">delete</a>(namespace) -> void</code>

#### Profiles

Types:

- <code><a href="./src/resources/ai/memory/namespaces/profiles/profiles.ts">AgentMemoryPageMeta</a></code>
- <code><a href="./src/resources/ai/memory/namespaces/profiles/profiles.ts">PageMeta</a></code>
- <code><a href="./src/resources/ai/memory/namespaces/profiles/profiles.ts">ProfileListResponse</a></code>
- <code><a href="./src/resources/ai/memory/namespaces/profiles/profiles.ts">ProfileDeleteResponse</a></code>
- <code><a href="./src/resources/ai/memory/namespaces/profiles/profiles.ts">ProfileIngestResponse</a></code>
- <code><a href="./src/resources/ai/memory/namespaces/profiles/profiles.ts">ProfileRecallResponse</a></code>
- <code><a href="./src/resources/ai/memory/namespaces/profiles/profiles.ts">ProfileRememberResponse</a></code>
- <code><a href="./src/resources/ai/memory/namespaces/profiles/profiles.ts">ProfileRetrieveSummaryResponse</a></code>

Methods:

- <code title="get /ai/memory/namespaces/{namespace}/profiles">client.ai.memory.namespaces.profiles.<a href="./src/resources/ai/memory/namespaces/profiles/profiles.ts">list</a>(namespace, { ...params }) -> ProfileListResponsesDefaultFlatPagination</code>
- <code title="delete /ai/memory/namespaces/{namespace}/profiles/{profile_id}">client.ai.memory.namespaces.profiles.<a href="./src/resources/ai/memory/namespaces/profiles/profiles.ts">delete</a>(profileID, { ...params }) -> ProfileDeleteResponse</code>
- <code title="post /ai/memory/namespaces/{namespace}/profiles/{profile_id}/ingest">client.ai.memory.namespaces.profiles.<a href="./src/resources/ai/memory/namespaces/profiles/profiles.ts">ingest</a>(profileID, { ...params }) -> ProfileIngestResponse</code>
- <code title="post /ai/memory/namespaces/{namespace}/profiles/{profile_id}/recall">client.ai.memory.namespaces.profiles.<a href="./src/resources/ai/memory/namespaces/profiles/profiles.ts">recall</a>(profileID, { ...params }) -> ProfileRecallResponse</code>
- <code title="post /ai/memory/namespaces/{namespace}/profiles/{profile_id}/remember">client.ai.memory.namespaces.profiles.<a href="./src/resources/ai/memory/namespaces/profiles/profiles.ts">remember</a>(profileID, { ...params }) -> ProfileRememberResponse</code>
- <code title="get /ai/memory/namespaces/{namespace}/profiles/{profile_id}/summary">client.ai.memory.namespaces.profiles.<a href="./src/resources/ai/memory/namespaces/profiles/profiles.ts">retrieveSummary</a>(profileID, { ...params }) -> ProfileRetrieveSummaryResponse</code>

##### Memories

Types:

- <code><a href="./src/resources/ai/memory/namespaces/profiles/memories.ts">MemoryRetrieveResponse</a></code>
- <code><a href="./src/resources/ai/memory/namespaces/profiles/memories.ts">MemoryListResponse</a></code>

Methods:

- <code title="get /ai/memory/namespaces/{namespace}/profiles/{profile_id}/memories">client.ai.memory.namespaces.profiles.memories.<a href="./src/resources/ai/memory/namespaces/profiles/memories.ts">list</a>(profileID, { ...params }) -> MemoryListResponsesDefaultFlatPagination</code>
- <code title="get /ai/memory/namespaces/{namespace}/profiles/{profile_id}/memories/{memory_id}">client.ai.memory.namespaces.profiles.memories.<a href="./src/resources/ai/memory/namespaces/profiles/memories.ts">retrieve</a>(memoryID, { ...params }) -> MemoryRetrieveResponse</code>

##### Sources

Types:

- <code><a href="./src/resources/ai/memory/namespaces/profiles/sources.ts">SourceRetrieveResponse</a></code>
- <code><a href="./src/resources/ai/memory/namespaces/profiles/sources.ts">SourceDeleteResponse</a></code>

Methods:

- <code title="get /ai/memory/namespaces/{namespace}/profiles/{profile_id}/sources">client.ai.memory.namespaces.profiles.sources.<a href="./src/resources/ai/memory/namespaces/profiles/sources.ts">list</a>(profileID, { ...params }) -> SourcesDefaultFlatPagination</code>
- <code title="delete /ai/memory/namespaces/{namespace}/profiles/{profile_id}/sources/{source_id}">client.ai.memory.namespaces.profiles.sources.<a href="./src/resources/ai/memory/namespaces/profiles/sources.ts">delete</a>(sourceID, { ...params }) -> SourceDeleteResponse</code>
- <code title="get /ai/memory/namespaces/{namespace}/profiles/{profile_id}/sources/{source_id}">client.ai.memory.namespaces.profiles.sources.<a href="./src/resources/ai/memory/namespaces/profiles/sources.ts">retrieve</a>(sourceID, { ...params }) -> SourceRetrieveResponse</code>

#### Settings

Types:

- <code><a href="./src/resources/ai/memory/namespaces/settings.ts">NamespaceSettings</a></code>
- <code><a href="./src/resources/ai/memory/namespaces/settings.ts">NamespaceSettingsResponse</a></code>
- <code><a href="./src/resources/ai/memory/namespaces/settings.ts">SummarySettings</a></code>

Methods:

- <code title="get /ai/memory/namespaces/{namespace}/settings">client.ai.memory.namespaces.settings.<a href="./src/resources/ai/memory/namespaces/settings.ts">list</a>(namespace) -> NamespaceSettingsResponse</code>
- <code title="patch /ai/memory/namespaces/{namespace}/settings">client.ai.memory.namespaces.settings.<a href="./src/resources/ai/memory/namespaces/settings.ts">patchAll</a>(namespace, { ...params }) -> NamespaceSettingsResponse</code>

## Avatars

Types:

- <code><a href="./src/resources/ai/avatars.ts">Avatar</a></code>
- <code><a href="./src/resources/ai/avatars.ts">AvatarID</a></code>
- <code><a href="./src/resources/ai/avatars.ts">AvatarResponse</a></code>
- <code><a href="./src/resources/ai/avatars.ts">AvatarType</a></code>

Methods:

- <code title="get /ai/avatars">client.ai.avatars.<a href="./src/resources/ai/avatars.ts">list</a>({ ...params }) -> AvatarsDefaultFlatPagination</code>
- <code title="post /ai/avatars">client.ai.avatars.<a href="./src/resources/ai/avatars.ts">create</a>({ ...params }) -> AvatarResponse</code>
- <code title="get /ai/avatars/{avatar_id}">client.ai.avatars.<a href="./src/resources/ai/avatars.ts">retrieve</a>(avatarID) -> AvatarResponse</code>
- <code title="patch /ai/avatars/{avatar_id}">client.ai.avatars.<a href="./src/resources/ai/avatars.ts">update</a>(avatarID, { ...params }) -> AvatarResponse</code>

## Tests

### Schedules

#### V1

##### CronJobs

Types:

- <code><a href="./src/resources/ai/tests/schedules/v1/cron-jobs.ts">ScheduledTestJob</a></code>
- <code><a href="./src/resources/ai/tests/schedules/v1/cron-jobs.ts">CronJobDeleteResponse</a></code>
- <code><a href="./src/resources/ai/tests/schedules/v1/cron-jobs.ts">CronJobRetrieveCronJobsResponse</a></code>

Methods:

- <code title="get /ai/tests/schedules/v1/cron-jobs">client.ai.tests.schedules.v1.cronJobs.<a href="./src/resources/ai/tests/schedules/v1/cron-jobs.ts">retrieveCronJobs</a>({ ...params }) -> CronJobRetrieveCronJobsResponse</code>
- <code title="post /ai/tests/schedules/v1/cron-jobs">client.ai.tests.schedules.v1.cronJobs.<a href="./src/resources/ai/tests/schedules/v1/cron-jobs.ts">cronJobs</a>({ ...params }) -> ScheduledTestJob</code>
- <code title="delete /ai/tests/schedules/v1/cron-jobs/{id}">client.ai.tests.schedules.v1.cronJobs.<a href="./src/resources/ai/tests/schedules/v1/cron-jobs.ts">delete</a>(id) -> unknown</code>
- <code title="get /ai/tests/schedules/v1/cron-jobs/{id}">client.ai.tests.schedules.v1.cronJobs.<a href="./src/resources/ai/tests/schedules/v1/cron-jobs.ts">retrieve</a>(id) -> ScheduledTestJob</code>
- <code title="patch /ai/tests/schedules/v1/cron-jobs/{id}">client.ai.tests.schedules.v1.cronJobs.<a href="./src/resources/ai/tests/schedules/v1/cron-jobs.ts">update</a>(id, { ...params }) -> ScheduledTestJob</code>

### TestFramework

#### V1

Types:

- <code><a href="./src/resources/ai/tests/test-framework/v1/v1.ts">V1RetrievePersonalitiesResponse</a></code>

Methods:

- <code title="get /ai/tests/test_framework/v1/personalities">client.ai.tests.testFramework.v1.<a href="./src/resources/ai/tests/test-framework/v1/v1.ts">retrievePersonalities</a>() -> V1RetrievePersonalitiesResponse</code>

##### Aiagents

Types:

- <code><a href="./src/resources/ai/tests/test-framework/v1/aiagents.ts">TestAgent</a></code>
- <code><a href="./src/resources/ai/tests/test-framework/v1/aiagents.ts">AiagentListResponse</a></code>
- <code><a href="./src/resources/ai/tests/test-framework/v1/aiagents.ts">AiagentDeleteResponse</a></code>

Methods:

- <code title="get /ai/tests/test_framework/v1/aiagents">client.ai.tests.testFramework.v1.aiagents.<a href="./src/resources/ai/tests/test-framework/v1/aiagents.ts">list</a>({ ...params }) -> AiagentListResponse</code>
- <code title="post /ai/tests/test_framework/v1/aiagents">client.ai.tests.testFramework.v1.aiagents.<a href="./src/resources/ai/tests/test-framework/v1/aiagents.ts">create</a>({ ...params }) -> TestAgent</code>
- <code title="delete /ai/tests/test_framework/v1/aiagents/{id}">client.ai.tests.testFramework.v1.aiagents.<a href="./src/resources/ai/tests/test-framework/v1/aiagents.ts">delete</a>(id) -> unknown</code>
- <code title="get /ai/tests/test_framework/v1/aiagents/{id}">client.ai.tests.testFramework.v1.aiagents.<a href="./src/resources/ai/tests/test-framework/v1/aiagents.ts">retrieve</a>(id) -> TestAgent</code>
- <code title="put /ai/tests/test_framework/v1/aiagents/{id}">client.ai.tests.testFramework.v1.aiagents.<a href="./src/resources/ai/tests/test-framework/v1/aiagents.ts">update</a>(id, { ...params }) -> TestAgent</code>

##### Metrics

Types:

- <code><a href="./src/resources/ai/tests/test-framework/v1/metrics.ts">AITestMetric</a></code>
- <code><a href="./src/resources/ai/tests/test-framework/v1/metrics.ts">CreateAITestMetricRequest</a></code>
- <code><a href="./src/resources/ai/tests/test-framework/v1/metrics.ts">ScenarioGenerationResponse</a></code>
- <code><a href="./src/resources/ai/tests/test-framework/v1/metrics.ts">MetricListResponse</a></code>
- <code><a href="./src/resources/ai/tests/test-framework/v1/metrics.ts">MetricDeleteResponse</a></code>
- <code><a href="./src/resources/ai/tests/test-framework/v1/metrics.ts">MetricBulkCreateResponse</a></code>
- <code><a href="./src/resources/ai/tests/test-framework/v1/metrics.ts">MetricRetrieveGenerateMetricsProgressResponse</a></code>

Methods:

- <code title="get /ai/tests/test_framework/v1/metrics">client.ai.tests.testFramework.v1.metrics.<a href="./src/resources/ai/tests/test-framework/v1/metrics.ts">list</a>({ ...params }) -> MetricListResponse</code>
- <code title="post /ai/tests/test_framework/v1/metrics">client.ai.tests.testFramework.v1.metrics.<a href="./src/resources/ai/tests/test-framework/v1/metrics.ts">create</a>({ ...params }) -> AITestMetric</code>
- <code title="post /ai/tests/test_framework/v1/metrics/bulk_create">client.ai.tests.testFramework.v1.metrics.<a href="./src/resources/ai/tests/test-framework/v1/metrics.ts">bulkCreate</a>([ ...body ]) -> MetricBulkCreateResponse</code>
- <code title="post /ai/tests/test_framework/v1/metrics/generate_metrics">client.ai.tests.testFramework.v1.metrics.<a href="./src/resources/ai/tests/test-framework/v1/metrics.ts">generateMetrics</a>({ ...params }) -> ScenarioGenerationResponse</code>
- <code title="get /ai/tests/test_framework/v1/metrics/generate_metrics_progress">client.ai.tests.testFramework.v1.metrics.<a href="./src/resources/ai/tests/test-framework/v1/metrics.ts">retrieveGenerateMetricsProgress</a>({ ...params }) -> MetricRetrieveGenerateMetricsProgressResponse</code>
- <code title="delete /ai/tests/test_framework/v1/metrics/{id}">client.ai.tests.testFramework.v1.metrics.<a href="./src/resources/ai/tests/test-framework/v1/metrics.ts">delete</a>(id) -> unknown</code>
- <code title="get /ai/tests/test_framework/v1/metrics/{id}">client.ai.tests.testFramework.v1.metrics.<a href="./src/resources/ai/tests/test-framework/v1/metrics.ts">retrieve</a>(id) -> AITestMetric</code>
- <code title="patch /ai/tests/test_framework/v1/metrics/{id}">client.ai.tests.testFramework.v1.metrics.<a href="./src/resources/ai/tests/test-framework/v1/metrics.ts">update</a>(id, { ...params }) -> AITestMetric</code>

##### Results

Types:

- <code><a href="./src/resources/ai/tests/test-framework/v1/results.ts">TestRunResult</a></code>
- <code><a href="./src/resources/ai/tests/test-framework/v1/results.ts">ResultListResponse</a></code>
- <code><a href="./src/resources/ai/tests/test-framework/v1/results.ts">ResultDeleteResponse</a></code>

Methods:

- <code title="get /ai/tests/test_framework/v1/results">client.ai.tests.testFramework.v1.results.<a href="./src/resources/ai/tests/test-framework/v1/results.ts">list</a>({ ...params }) -> ResultListResponse</code>
- <code title="delete /ai/tests/test_framework/v1/results/{id}">client.ai.tests.testFramework.v1.results.<a href="./src/resources/ai/tests/test-framework/v1/results.ts">delete</a>(id) -> unknown</code>
- <code title="get /ai/tests/test_framework/v1/results/{id}">client.ai.tests.testFramework.v1.results.<a href="./src/resources/ai/tests/test-framework/v1/results.ts">retrieve</a>(id) -> TestRunResult</code>
- <code title="post /ai/tests/test_framework/v1/results/{id}/rerun">client.ai.tests.testFramework.v1.results.<a href="./src/resources/ai/tests/test-framework/v1/results.ts">rerun</a>(id) -> TestRunResult</code>

##### Scenarios

Types:

- <code><a href="./src/resources/ai/tests/test-framework/v1/scenarios.ts">EvaluatorScenarioDetail</a></code>
- <code><a href="./src/resources/ai/tests/test-framework/v1/scenarios.ts">ScenarioListResponse</a></code>
- <code><a href="./src/resources/ai/tests/test-framework/v1/scenarios.ts">ScenarioDeleteResponse</a></code>
- <code><a href="./src/resources/ai/tests/test-framework/v1/scenarios.ts">ScenarioRetrieveGenerateProgressResponse</a></code>
- <code><a href="./src/resources/ai/tests/test-framework/v1/scenarios.ts">ScenarioRetrieveScenarioAgentProgressResponse</a></code>
- <code><a href="./src/resources/ai/tests/test-framework/v1/scenarios.ts">ScenarioRunScenariosResponse</a></code>
- <code><a href="./src/resources/ai/tests/test-framework/v1/scenarios.ts">ScenarioScenarioAgentResponse</a></code>

Methods:

- <code title="get /ai/tests/test_framework/v1/scenarios">client.ai.tests.testFramework.v1.scenarios.<a href="./src/resources/ai/tests/test-framework/v1/scenarios.ts">list</a>({ ...params }) -> ScenarioListResponse</code>
- <code title="post /ai/tests/test_framework/v1/scenarios">client.ai.tests.testFramework.v1.scenarios.<a href="./src/resources/ai/tests/test-framework/v1/scenarios.ts">create</a>({ ...params }) -> EvaluatorScenarioDetail</code>
- <code title="get /ai/tests/test_framework/v1/scenarios/export_scenarios">client.ai.tests.testFramework.v1.scenarios.<a href="./src/resources/ai/tests/test-framework/v1/scenarios.ts">retrieveExportScenarios</a>({ ...params }) -> Response</code>
- <code title="post /ai/tests/test_framework/v1/scenarios/generate-bg">client.ai.tests.testFramework.v1.scenarios.<a href="./src/resources/ai/tests/test-framework/v1/scenarios.ts">generateBg</a>({ ...params }) -> ScenarioGenerationResponse</code>
- <code title="get /ai/tests/test_framework/v1/scenarios/generate-progress">client.ai.tests.testFramework.v1.scenarios.<a href="./src/resources/ai/tests/test-framework/v1/scenarios.ts">retrieveGenerateProgress</a>({ ...params }) -> ScenarioRetrieveGenerateProgressResponse</code>
- <code title="post /ai/tests/test_framework/v1/scenarios/run_scenarios">client.ai.tests.testFramework.v1.scenarios.<a href="./src/resources/ai/tests/test-framework/v1/scenarios.ts">runScenarios</a>({ ...params }) -> ScenarioRunScenariosResponse</code>
- <code title="post /ai/tests/test_framework/v1/scenarios/scenario-agent">client.ai.tests.testFramework.v1.scenarios.<a href="./src/resources/ai/tests/test-framework/v1/scenarios.ts">scenarioAgent</a>({ ...params }) -> ScenarioScenarioAgentResponse</code>
- <code title="get /ai/tests/test_framework/v1/scenarios/scenario-agent-progress">client.ai.tests.testFramework.v1.scenarios.<a href="./src/resources/ai/tests/test-framework/v1/scenarios.ts">retrieveScenarioAgentProgress</a>({ ...params }) -> ScenarioRetrieveScenarioAgentProgressResponse</code>
- <code title="delete /ai/tests/test_framework/v1/scenarios/{id}">client.ai.tests.testFramework.v1.scenarios.<a href="./src/resources/ai/tests/test-framework/v1/scenarios.ts">delete</a>(id) -> unknown</code>
- <code title="get /ai/tests/test_framework/v1/scenarios/{id}">client.ai.tests.testFramework.v1.scenarios.<a href="./src/resources/ai/tests/test-framework/v1/scenarios.ts">retrieve</a>(id) -> EvaluatorScenarioDetail</code>
- <code title="patch /ai/tests/test_framework/v1/scenarios/{id}">client.ai.tests.testFramework.v1.scenarios.<a href="./src/resources/ai/tests/test-framework/v1/scenarios.ts">update</a>(id, { ...params }) -> EvaluatorScenarioDetail</code>

## Sandboxes

Types:

- <code><a href="./src/resources/ai/sandboxes/sandboxes.ts">GPUSpec</a></code>
- <code><a href="./src/resources/ai/sandboxes/sandboxes.ts">ImageSpec</a></code>
- <code><a href="./src/resources/ai/sandboxes/sandboxes.ts">LogStream</a></code>
- <code><a href="./src/resources/ai/sandboxes/sandboxes.ts">ReadinessProbe</a></code>
- <code><a href="./src/resources/ai/sandboxes/sandboxes.ts">Sandbox</a></code>
- <code><a href="./src/resources/ai/sandboxes/sandboxes.ts">SandboxRespData</a></code>
- <code><a href="./src/resources/ai/sandboxes/sandboxes.ts">SandboxState</a></code>
- <code><a href="./src/resources/ai/sandboxes/sandboxes.ts">SandboxRetrieveLogsResponse</a></code>
- <code><a href="./src/resources/ai/sandboxes/sandboxes.ts">SandboxRetrieveMetricsResponse</a></code>

Methods:

- <code title="get /ai/sandboxes">client.ai.sandboxes.<a href="./src/resources/ai/sandboxes/sandboxes.ts">list</a>({ ...params }) -> SandboxesDefaultFlatPagination</code>
- <code title="post /ai/sandboxes">client.ai.sandboxes.<a href="./src/resources/ai/sandboxes/sandboxes.ts">create</a>({ ...params }) -> SandboxRespData</code>
- <code title="get /ai/sandboxes/{sandbox_id}">client.ai.sandboxes.<a href="./src/resources/ai/sandboxes/sandboxes.ts">retrieve</a>(sandboxID) -> SandboxRespData</code>
- <code title="patch /ai/sandboxes/{sandbox_id}">client.ai.sandboxes.<a href="./src/resources/ai/sandboxes/sandboxes.ts">update</a>(sandboxID, { ...params }) -> SandboxRespData</code>
- <code title="get /ai/sandboxes/{sandbox_id}/logs">client.ai.sandboxes.<a href="./src/resources/ai/sandboxes/sandboxes.ts">retrieveLogs</a>(sandboxID, { ...params }) -> SandboxRetrieveLogsResponse</code>
- <code title="get /ai/sandboxes/{sandbox_id}/metrics">client.ai.sandboxes.<a href="./src/resources/ai/sandboxes/sandboxes.ts">retrieveMetrics</a>(sandboxID, { ...params }) -> SandboxRetrieveMetricsResponse</code>
- <code title="post /ai/sandboxes/{sandbox_id}/terminate">client.ai.sandboxes.<a href="./src/resources/ai/sandboxes/sandboxes.ts">terminate</a>(sandboxID, { ...params }) -> SandboxRespData</code>
- <code title="get /ai/sandboxes/{sandbox_id}/wait">client.ai.sandboxes.<a href="./src/resources/ai/sandboxes/sandboxes.ts">retrieveWait</a>(sandboxID, { ...params }) -> SandboxRespData</code>

### Execs

Types:

- <code><a href="./src/resources/ai/sandboxes/execs/execs.ts">Exec</a></code>
- <code><a href="./src/resources/ai/sandboxes/execs/execs.ts">ExecRespData</a></code>
- <code><a href="./src/resources/ai/sandboxes/execs/execs.ts">ExecStatus</a></code>

Methods:

- <code title="get /ai/sandboxes/{sandbox_id}/execs">client.ai.sandboxes.execs.<a href="./src/resources/ai/sandboxes/execs/execs.ts">list</a>(sandboxID, { ...params }) -> ExecsDefaultFlatPagination</code>
- <code title="post /ai/sandboxes/{sandbox_id}/execs">client.ai.sandboxes.execs.<a href="./src/resources/ai/sandboxes/execs/execs.ts">create</a>(sandboxID, { ...params }) -> ExecRespData</code>
- <code title="get /ai/sandboxes/{sandbox_id}/execs/{exec_id}">client.ai.sandboxes.execs.<a href="./src/resources/ai/sandboxes/execs/execs.ts">retrieve</a>(execID, { ...params }) -> ExecRespData</code>
- <code title="post /ai/sandboxes/{sandbox_id}/execs/{exec_id}/kill">client.ai.sandboxes.execs.<a href="./src/resources/ai/sandboxes/execs/execs.ts">kill</a>(execID, { ...params }) -> ExecRespData</code>

#### Stdin

Methods:

- <code title="post /ai/sandboxes/{sandbox_id}/execs/{exec_id}/stdin/close">client.ai.sandboxes.execs.stdin.<a href="./src/resources/ai/sandboxes/execs/stdin.ts">close</a>(execID, { ...params }) -> ExecRespData</code>

### Files

Types:

- <code><a href="./src/resources/ai/sandboxes/files.ts">FileEntry</a></code>
- <code><a href="./src/resources/ai/sandboxes/files.ts">FileCreateResponse</a></code>

Methods:

- <code title="delete /ai/sandboxes/{sandbox_id}/files">client.ai.sandboxes.files.<a href="./src/resources/ai/sandboxes/files.ts">deleteAll</a>(sandboxID, { ...params }) -> void</code>
- <code title="get /ai/sandboxes/{sandbox_id}/files">client.ai.sandboxes.files.<a href="./src/resources/ai/sandboxes/files.ts">list</a>(sandboxID, { ...params }) -> FileEntriesDefaultFlatPagination</code>
- <code title="put /ai/sandboxes/{sandbox_id}/files">client.ai.sandboxes.files.<a href="./src/resources/ai/sandboxes/files.ts">create</a>(sandboxID, body, { ...params }) -> FileCreateResponse</code>

### Stdin

Methods:

- <code title="post /ai/sandboxes/{sandbox_id}/stdin/close">client.ai.sandboxes.stdin.<a href="./src/resources/ai/sandboxes/stdin.ts">close</a>(sandboxID, { ...params }) -> SandboxRespData</code>

# AuditEvents

Types:

- <code><a href="./src/resources/audit-events.ts">AuditEventListResponse</a></code>

Methods:

- <code title="get /audit_events">client.auditEvents.<a href="./src/resources/audit-events.ts">list</a>({ ...params }) -> AuditEventListResponsesDefaultFlatPagination</code>

# AuthenticationProviders

Types:

- <code><a href="./src/resources/authentication-providers.ts">AuthenticationProvider</a></code>
- <code><a href="./src/resources/authentication-providers.ts">PaginationMeta</a></code>
- <code><a href="./src/resources/authentication-providers.ts">Settings</a></code>
- <code><a href="./src/resources/authentication-providers.ts">AuthenticationProviderCreateResponse</a></code>
- <code><a href="./src/resources/authentication-providers.ts">AuthenticationProviderRetrieveResponse</a></code>
- <code><a href="./src/resources/authentication-providers.ts">AuthenticationProviderUpdateResponse</a></code>
- <code><a href="./src/resources/authentication-providers.ts">AuthenticationProviderDeleteResponse</a></code>

Methods:

- <code title="get /authentication_providers">client.authenticationProviders.<a href="./src/resources/authentication-providers.ts">list</a>({ ...params }) -> AuthenticationProvidersDefaultFlatPagination</code>
- <code title="post /authentication_providers">client.authenticationProviders.<a href="./src/resources/authentication-providers.ts">create</a>({ ...params }) -> AuthenticationProviderCreateResponse</code>
- <code title="delete /authentication_providers/{id}">client.authenticationProviders.<a href="./src/resources/authentication-providers.ts">delete</a>(id) -> AuthenticationProviderDeleteResponse</code>
- <code title="get /authentication_providers/{id}">client.authenticationProviders.<a href="./src/resources/authentication-providers.ts">retrieve</a>(id) -> AuthenticationProviderRetrieveResponse</code>
- <code title="patch /authentication_providers/{id}">client.authenticationProviders.<a href="./src/resources/authentication-providers.ts">update</a>(id, { ...params }) -> AuthenticationProviderUpdateResponse</code>

# AvailablePhoneNumberBlocks

Types:

- <code><a href="./src/resources/available-phone-number-blocks.ts">AvailablePhoneNumberBlockListResponse</a></code>

Methods:

- <code title="get /available_phone_number_blocks">client.availablePhoneNumberBlocks.<a href="./src/resources/available-phone-number-blocks.ts">list</a>({ ...params }) -> AvailablePhoneNumberBlockListResponse</code>

# AvailablePhoneNumbers

Types:

- <code><a href="./src/resources/available-phone-numbers.ts">AvailablePhoneNumberListResponse</a></code>

Methods:

- <code title="get /available_phone_numbers">client.availablePhoneNumbers.<a href="./src/resources/available-phone-numbers.ts">list</a>({ ...params }) -> AvailablePhoneNumberListResponse</code>

# Balance

Types:

- <code><a href="./src/resources/balance.ts">BalanceRetrieveResponse</a></code>

Methods:

- <code title="get /balance">client.balance.<a href="./src/resources/balance.ts">retrieve</a>() -> BalanceRetrieveResponse</code>

# BillingGroups

Types:

- <code><a href="./src/resources/billing-groups.ts">BillingGroup</a></code>
- <code><a href="./src/resources/billing-groups.ts">BillingGroupCreateResponse</a></code>
- <code><a href="./src/resources/billing-groups.ts">BillingGroupRetrieveResponse</a></code>
- <code><a href="./src/resources/billing-groups.ts">BillingGroupUpdateResponse</a></code>
- <code><a href="./src/resources/billing-groups.ts">BillingGroupDeleteResponse</a></code>

Methods:

- <code title="get /billing_groups">client.billingGroups.<a href="./src/resources/billing-groups.ts">list</a>({ ...params }) -> BillingGroupsDefaultFlatPagination</code>
- <code title="post /billing_groups">client.billingGroups.<a href="./src/resources/billing-groups.ts">create</a>({ ...params }) -> BillingGroupCreateResponse</code>
- <code title="delete /billing_groups/{id}">client.billingGroups.<a href="./src/resources/billing-groups.ts">delete</a>(id) -> BillingGroupDeleteResponse</code>
- <code title="get /billing_groups/{id}">client.billingGroups.<a href="./src/resources/billing-groups.ts">retrieve</a>(id) -> BillingGroupRetrieveResponse</code>
- <code title="patch /billing_groups/{id}">client.billingGroups.<a href="./src/resources/billing-groups.ts">update</a>(id, { ...params }) -> BillingGroupUpdateResponse</code>

# BulkSimCardActions

Types:

- <code><a href="./src/resources/bulk-sim-card-actions.ts">BulkSimCardActionDetailed</a></code>
- <code><a href="./src/resources/bulk-sim-card-actions.ts">SimCardActionsSummary</a></code>
- <code><a href="./src/resources/bulk-sim-card-actions.ts">BulkSimCardActionRetrieveResponse</a></code>

Methods:

- <code title="get /bulk_sim_card_actions">client.bulkSimCardActions.<a href="./src/resources/bulk-sim-card-actions.ts">list</a>({ ...params }) -> BulkSimCardActionDetailedsDefaultFlatPagination</code>
- <code title="get /bulk_sim_card_actions/{id}">client.bulkSimCardActions.<a href="./src/resources/bulk-sim-card-actions.ts">retrieve</a>(id) -> BulkSimCardActionRetrieveResponse</code>

# BundlePricing

## BillingBundles

Types:

- <code><a href="./src/resources/bundle-pricing/billing-bundles.ts">BillingBundleSummary</a></code>
- <code><a href="./src/resources/bundle-pricing/billing-bundles.ts">PaginationResponse</a></code>
- <code><a href="./src/resources/bundle-pricing/billing-bundles.ts">BillingBundleRetrieveResponse</a></code>

Methods:

- <code title="get /bundle_pricing/billing_bundles">client.bundlePricing.billingBundles.<a href="./src/resources/bundle-pricing/billing-bundles.ts">list</a>({ ...params }) -> BillingBundleSummariesDefaultFlatPagination</code>
- <code title="get /bundle_pricing/billing_bundles/{bundle_id}">client.bundlePricing.billingBundles.<a href="./src/resources/bundle-pricing/billing-bundles.ts">retrieve</a>(bundleID, { ...params }) -> BillingBundleRetrieveResponse</code>

## UserBundles

Types:

- <code><a href="./src/resources/bundle-pricing/user-bundles.ts">UserBundle</a></code>
- <code><a href="./src/resources/bundle-pricing/user-bundles.ts">UserBundleResource</a></code>
- <code><a href="./src/resources/bundle-pricing/user-bundles.ts">UserBundleCreateResponse</a></code>
- <code><a href="./src/resources/bundle-pricing/user-bundles.ts">UserBundleRetrieveResponse</a></code>
- <code><a href="./src/resources/bundle-pricing/user-bundles.ts">UserBundleDeactivateResponse</a></code>
- <code><a href="./src/resources/bundle-pricing/user-bundles.ts">UserBundleListResourcesResponse</a></code>
- <code><a href="./src/resources/bundle-pricing/user-bundles.ts">UserBundleListUnusedResponse</a></code>

Methods:

- <code title="get /bundle_pricing/user_bundles">client.bundlePricing.userBundles.<a href="./src/resources/bundle-pricing/user-bundles.ts">list</a>({ ...params }) -> UserBundlesDefaultFlatPagination</code>
- <code title="post /bundle_pricing/user_bundles/bulk">client.bundlePricing.userBundles.<a href="./src/resources/bundle-pricing/user-bundles.ts">create</a>({ ...params }) -> UserBundleCreateResponse</code>
- <code title="get /bundle_pricing/user_bundles/unused">client.bundlePricing.userBundles.<a href="./src/resources/bundle-pricing/user-bundles.ts">listUnused</a>({ ...params }) -> UserBundleListUnusedResponse</code>
- <code title="delete /bundle_pricing/user_bundles/{user_bundle_id}">client.bundlePricing.userBundles.<a href="./src/resources/bundle-pricing/user-bundles.ts">deactivate</a>(userBundleID, { ...params }) -> UserBundleDeactivateResponse</code>
- <code title="get /bundle_pricing/user_bundles/{user_bundle_id}">client.bundlePricing.userBundles.<a href="./src/resources/bundle-pricing/user-bundles.ts">retrieve</a>(userBundleID, { ...params }) -> UserBundleRetrieveResponse</code>
- <code title="get /bundle_pricing/user_bundles/{user_bundle_id}/resources">client.bundlePricing.userBundles.<a href="./src/resources/bundle-pricing/user-bundles.ts">listResources</a>(userBundleID, { ...params }) -> UserBundleListResourcesResponse</code>

# CallControlApplications

Types:

- <code><a href="./src/resources/call-control-applications.ts">CallControlApplication</a></code>
- <code><a href="./src/resources/call-control-applications.ts">CallControlApplicationInbound</a></code>
- <code><a href="./src/resources/call-control-applications.ts">CallControlApplicationOutbound</a></code>
- <code><a href="./src/resources/call-control-applications.ts">CallControlApplicationCreateResponse</a></code>
- <code><a href="./src/resources/call-control-applications.ts">CallControlApplicationRetrieveResponse</a></code>
- <code><a href="./src/resources/call-control-applications.ts">CallControlApplicationUpdateResponse</a></code>
- <code><a href="./src/resources/call-control-applications.ts">CallControlApplicationDeleteResponse</a></code>

Methods:

- <code title="get /call_control_applications">client.callControlApplications.<a href="./src/resources/call-control-applications.ts">list</a>({ ...params }) -> CallControlApplicationsDefaultFlatPagination</code>
- <code title="post /call_control_applications">client.callControlApplications.<a href="./src/resources/call-control-applications.ts">create</a>({ ...params }) -> CallControlApplicationCreateResponse</code>
- <code title="delete /call_control_applications/{id}">client.callControlApplications.<a href="./src/resources/call-control-applications.ts">delete</a>(id) -> CallControlApplicationDeleteResponse</code>
- <code title="get /call_control_applications/{id}">client.callControlApplications.<a href="./src/resources/call-control-applications.ts">retrieve</a>(id) -> CallControlApplicationRetrieveResponse</code>
- <code title="patch /call_control_applications/{id}">client.callControlApplications.<a href="./src/resources/call-control-applications.ts">update</a>(id, { ...params }) -> CallControlApplicationUpdateResponse</code>

# CallEvents

Types:

- <code><a href="./src/resources/call-events.ts">CallEventListResponse</a></code>

Methods:

- <code title="get /call_events">client.callEvents.<a href="./src/resources/call-events.ts">list</a>({ ...params }) -> CallEventListResponsesDefaultFlatPagination</code>

# Calls

Types:

- <code><a href="./src/resources/calls/calls.ts">CallAssistantRequest</a></code>
- <code><a href="./src/resources/calls/calls.ts">ConversationRelayEmbeddedConfig</a></code>
- <code><a href="./src/resources/calls/calls.ts">ConversationRelayInterruptionSettings</a></code>
- <code><a href="./src/resources/calls/calls.ts">ConversationRelayLanguage</a></code>
- <code><a href="./src/resources/calls/calls.ts">CustomSipHeader</a></code>
- <code><a href="./src/resources/calls/calls.ts">DialogflowConfig</a></code>
- <code><a href="./src/resources/calls/calls.ts">SipHeader</a></code>
- <code><a href="./src/resources/calls/calls.ts">SoundModifications</a></code>
- <code><a href="./src/resources/calls/calls.ts">StreamBidirectionalCodec</a></code>
- <code><a href="./src/resources/calls/calls.ts">StreamBidirectionalMode</a></code>
- <code><a href="./src/resources/calls/calls.ts">StreamBidirectionalSamplingRate</a></code>
- <code><a href="./src/resources/calls/calls.ts">StreamBidirectionalTargetLegs</a></code>
- <code><a href="./src/resources/calls/calls.ts">StreamCodec</a></code>
- <code><a href="./src/resources/calls/calls.ts">CallDialResponse</a></code>
- <code><a href="./src/resources/calls/calls.ts">CallRetrieveStatusResponse</a></code>

Methods:

- <code title="post /calls">client.calls.<a href="./src/resources/calls/calls.ts">dial</a>({ ...params }) -> CallDialResponse</code>
- <code title="get /calls/{call_control_id}">client.calls.<a href="./src/resources/calls/calls.ts">retrieveStatus</a>(callControlID) -> CallRetrieveStatusResponse</code>

## Actions

Types:

- <code><a href="./src/resources/calls/actions.ts">AIAssistantJoinParticipant</a></code>
- <code><a href="./src/resources/calls/actions.ts">AssistantMessage</a></code>
- <code><a href="./src/resources/calls/actions.ts">AwsVoiceSettings</a></code>
- <code><a href="./src/resources/calls/actions.ts">CallControlCommandResult</a></code>
- <code><a href="./src/resources/calls/actions.ts">CallControlCommandResultWithConversationID</a></code>
- <code><a href="./src/resources/calls/actions.ts">ConversationRelayBackgroundAudio</a></code>
- <code><a href="./src/resources/calls/actions.ts">ConversationRelayInterruptible</a></code>
- <code><a href="./src/resources/calls/actions.ts">ConversationRelayTranscriptionEngineConfig</a></code>
- <code><a href="./src/resources/calls/actions.ts">DeepgramEnglishTranscriptionLanguage</a></code>
- <code><a href="./src/resources/calls/actions.ts">DeepgramFluxConfig</a></code>
- <code><a href="./src/resources/calls/actions.ts">DeepgramFluxMultiConfig</a></code>
- <code><a href="./src/resources/calls/actions.ts">DeepgramNova2Config</a></code>
- <code><a href="./src/resources/calls/actions.ts">DeepgramNova2SpecialtyConfig</a></code>
- <code><a href="./src/resources/calls/actions.ts">DeepgramNova3Config</a></code>
- <code><a href="./src/resources/calls/actions.ts">DeepgramNova3MedicalConfig</a></code>
- <code><a href="./src/resources/calls/actions.ts">DeveloperMessage</a></code>
- <code><a href="./src/resources/calls/actions.ts">ElevenLabsVoiceSettings</a></code>
- <code><a href="./src/resources/calls/actions.ts">GoogleTranscriptionLanguage</a></code>
- <code><a href="./src/resources/calls/actions.ts">InterruptionSettings</a></code>
- <code><a href="./src/resources/calls/actions.ts">Loopcount</a></code>
- <code><a href="./src/resources/calls/actions.ts">PayPromptValue</a></code>
- <code><a href="./src/resources/calls/actions.ts">SonioxVoiceSettings</a></code>
- <code><a href="./src/resources/calls/actions.ts">StopRecordingRequest</a></code>
- <code><a href="./src/resources/calls/actions.ts">SystemMessage</a></code>
- <code><a href="./src/resources/calls/actions.ts">TelnyxTranscriptionLanguage</a></code>
- <code><a href="./src/resources/calls/actions.ts">TelnyxVoiceSettings</a></code>
- <code><a href="./src/resources/calls/actions.ts">ToolMessage</a></code>
- <code><a href="./src/resources/calls/actions.ts">TranscriptionConfig</a></code>
- <code><a href="./src/resources/calls/actions.ts">TranscriptionEngineAConfig</a></code>
- <code><a href="./src/resources/calls/actions.ts">TranscriptionEngineAssemblyaiConfig</a></code>
- <code><a href="./src/resources/calls/actions.ts">TranscriptionEngineAzureConfig</a></code>
- <code><a href="./src/resources/calls/actions.ts">TranscriptionEngineBConfig</a></code>
- <code><a href="./src/resources/calls/actions.ts">TranscriptionEngineCohereConfig</a></code>
- <code><a href="./src/resources/calls/actions.ts">TranscriptionEngineCommunityConfig</a></code>
- <code><a href="./src/resources/calls/actions.ts">TranscriptionEngineDeepgramConfig</a></code>
- <code><a href="./src/resources/calls/actions.ts">TranscriptionEngineFishAudioConfig</a></code>
- <code><a href="./src/resources/calls/actions.ts">TranscriptionEngineGoogleConfig</a></code>
- <code><a href="./src/resources/calls/actions.ts">TranscriptionEngineHumainConfig</a></code>
- <code><a href="./src/resources/calls/actions.ts">TranscriptionEngineParakeetConfig</a></code>
- <code><a href="./src/resources/calls/actions.ts">TranscriptionEngineReson8Config</a></code>
- <code><a href="./src/resources/calls/actions.ts">TranscriptionEngineSonioxConfig</a></code>
- <code><a href="./src/resources/calls/actions.ts">TranscriptionEngineSpeechmaticsConfig</a></code>
- <code><a href="./src/resources/calls/actions.ts">TranscriptionEngineTelnyxConfig</a></code>
- <code><a href="./src/resources/calls/actions.ts">TranscriptionEngineXaiConfig</a></code>
- <code><a href="./src/resources/calls/actions.ts">TranscriptionStartRequest</a></code>
- <code><a href="./src/resources/calls/actions.ts">UserMessage</a></code>
- <code><a href="./src/resources/calls/actions.ts">ActionAddAIAssistantMessagesResponse</a></code>
- <code><a href="./src/resources/calls/actions.ts">ActionAnswerResponse</a></code>
- <code><a href="./src/resources/calls/actions.ts">ActionBridgeResponse</a></code>
- <code><a href="./src/resources/calls/actions.ts">ActionEnqueueResponse</a></code>
- <code><a href="./src/resources/calls/actions.ts">ActionGatherResponse</a></code>
- <code><a href="./src/resources/calls/actions.ts">ActionGatherUsingAIResponse</a></code>
- <code><a href="./src/resources/calls/actions.ts">ActionGatherUsingAudioResponse</a></code>
- <code><a href="./src/resources/calls/actions.ts">ActionGatherUsingSpeakResponse</a></code>
- <code><a href="./src/resources/calls/actions.ts">ActionHangupResponse</a></code>
- <code><a href="./src/resources/calls/actions.ts">ActionJoinAIAssistantResponse</a></code>
- <code><a href="./src/resources/calls/actions.ts">ActionLeaveQueueResponse</a></code>
- <code><a href="./src/resources/calls/actions.ts">ActionPauseRecordingResponse</a></code>
- <code><a href="./src/resources/calls/actions.ts">ActionPayResponse</a></code>
- <code><a href="./src/resources/calls/actions.ts">ActionReferResponse</a></code>
- <code><a href="./src/resources/calls/actions.ts">ActionRejectResponse</a></code>
- <code><a href="./src/resources/calls/actions.ts">ActionResumeRecordingResponse</a></code>
- <code><a href="./src/resources/calls/actions.ts">ActionSendDtmfResponse</a></code>
- <code><a href="./src/resources/calls/actions.ts">ActionSendSipInfoResponse</a></code>
- <code><a href="./src/resources/calls/actions.ts">ActionSpeakResponse</a></code>
- <code><a href="./src/resources/calls/actions.ts">ActionStartAIAssistantResponse</a></code>
- <code><a href="./src/resources/calls/actions.ts">ActionStartConversationRelayResponse</a></code>
- <code><a href="./src/resources/calls/actions.ts">ActionStartForkingResponse</a></code>
- <code><a href="./src/resources/calls/actions.ts">ActionStartNoiseSuppressionResponse</a></code>
- <code><a href="./src/resources/calls/actions.ts">ActionStartPlaybackResponse</a></code>
- <code><a href="./src/resources/calls/actions.ts">ActionStartRecordingResponse</a></code>
- <code><a href="./src/resources/calls/actions.ts">ActionStartSiprecResponse</a></code>
- <code><a href="./src/resources/calls/actions.ts">ActionStartStreamingResponse</a></code>
- <code><a href="./src/resources/calls/actions.ts">ActionStartTranscriptionResponse</a></code>
- <code><a href="./src/resources/calls/actions.ts">ActionStopAIAssistantResponse</a></code>
- <code><a href="./src/resources/calls/actions.ts">ActionStopConversationRelayResponse</a></code>
- <code><a href="./src/resources/calls/actions.ts">ActionStopForkingResponse</a></code>
- <code><a href="./src/resources/calls/actions.ts">ActionStopGatherResponse</a></code>
- <code><a href="./src/resources/calls/actions.ts">ActionStopNoiseSuppressionResponse</a></code>
- <code><a href="./src/resources/calls/actions.ts">ActionStopPlaybackResponse</a></code>
- <code><a href="./src/resources/calls/actions.ts">ActionStopRecordingResponse</a></code>
- <code><a href="./src/resources/calls/actions.ts">ActionStopSiprecResponse</a></code>
- <code><a href="./src/resources/calls/actions.ts">ActionStopStreamingResponse</a></code>
- <code><a href="./src/resources/calls/actions.ts">ActionStopTranscriptionResponse</a></code>
- <code><a href="./src/resources/calls/actions.ts">ActionSwitchSupervisorRoleResponse</a></code>
- <code><a href="./src/resources/calls/actions.ts">ActionTransferResponse</a></code>
- <code><a href="./src/resources/calls/actions.ts">ActionUpdateClientStateResponse</a></code>

Methods:

- <code title="post /calls/{call_control_id}/actions/ai_assistant_start">client.calls.actions.<a href="./src/resources/calls/actions.ts">startAIAssistant</a>(callControlID, { ...params }) -> ActionStartAIAssistantResponse</code>
- <code title="post /calls/{call_control_id}/actions/ai_assistant_stop">client.calls.actions.<a href="./src/resources/calls/actions.ts">stopAIAssistant</a>(callControlID, { ...params }) -> ActionStopAIAssistantResponse</code>
- <code title="post /calls/{call_control_id}/actions/answer">client.calls.actions.<a href="./src/resources/calls/actions.ts">answer</a>(callControlID, { ...params }) -> ActionAnswerResponse</code>
- <code title="post /calls/{call_control_id}/actions/bridge">client.calls.actions.<a href="./src/resources/calls/actions.ts">bridge</a>(callControlIDToBridge, { ...params }) -> ActionBridgeResponse</code>
- <code title="put /calls/{call_control_id}/actions/client_state_update">client.calls.actions.<a href="./src/resources/calls/actions.ts">updateClientState</a>(callControlID, { ...params }) -> ActionUpdateClientStateResponse</code>
- <code title="post /calls/{call_control_id}/actions/enqueue">client.calls.actions.<a href="./src/resources/calls/actions.ts">enqueue</a>(callControlID, { ...params }) -> ActionEnqueueResponse</code>
- <code title="post /calls/{call_control_id}/actions/fork_start">client.calls.actions.<a href="./src/resources/calls/actions.ts">startForking</a>(callControlID, { ...params }) -> ActionStartForkingResponse</code>
- <code title="post /calls/{call_control_id}/actions/fork_stop">client.calls.actions.<a href="./src/resources/calls/actions.ts">stopForking</a>(callControlID, { ...params }) -> ActionStopForkingResponse</code>
- <code title="post /calls/{call_control_id}/actions/gather">client.calls.actions.<a href="./src/resources/calls/actions.ts">gather</a>(callControlID, { ...params }) -> ActionGatherResponse</code>
- <code title="post /calls/{call_control_id}/actions/gather_stop">client.calls.actions.<a href="./src/resources/calls/actions.ts">stopGather</a>(callControlID, { ...params }) -> ActionStopGatherResponse</code>
- <code title="post /calls/{call_control_id}/actions/gather_using_ai">client.calls.actions.<a href="./src/resources/calls/actions.ts">gatherUsingAI</a>(callControlID, { ...params }) -> ActionGatherUsingAIResponse</code>
- <code title="post /calls/{call_control_id}/actions/gather_using_audio">client.calls.actions.<a href="./src/resources/calls/actions.ts">gatherUsingAudio</a>(callControlID, { ...params }) -> ActionGatherUsingAudioResponse</code>
- <code title="post /calls/{call_control_id}/actions/gather_using_speak">client.calls.actions.<a href="./src/resources/calls/actions.ts">gatherUsingSpeak</a>(callControlID, { ...params }) -> ActionGatherUsingSpeakResponse</code>
- <code title="post /calls/{call_control_id}/actions/hangup">client.calls.actions.<a href="./src/resources/calls/actions.ts">hangup</a>(callControlID, { ...params }) -> ActionHangupResponse</code>
- <code title="post /calls/{call_control_id}/actions/leave_queue">client.calls.actions.<a href="./src/resources/calls/actions.ts">leaveQueue</a>(callControlID, { ...params }) -> ActionLeaveQueueResponse</code>
- <code title="post /calls/{call_control_id}/actions/playback_start">client.calls.actions.<a href="./src/resources/calls/actions.ts">startPlayback</a>(callControlID, { ...params }) -> ActionStartPlaybackResponse</code>
- <code title="post /calls/{call_control_id}/actions/playback_stop">client.calls.actions.<a href="./src/resources/calls/actions.ts">stopPlayback</a>(callControlID, { ...params }) -> ActionStopPlaybackResponse</code>
- <code title="post /calls/{call_control_id}/actions/record_pause">client.calls.actions.<a href="./src/resources/calls/actions.ts">pauseRecording</a>(callControlID, { ...params }) -> ActionPauseRecordingResponse</code>
- <code title="post /calls/{call_control_id}/actions/record_resume">client.calls.actions.<a href="./src/resources/calls/actions.ts">resumeRecording</a>(callControlID, { ...params }) -> ActionResumeRecordingResponse</code>
- <code title="post /calls/{call_control_id}/actions/record_start">client.calls.actions.<a href="./src/resources/calls/actions.ts">startRecording</a>(callControlID, { ...params }) -> ActionStartRecordingResponse</code>
- <code title="post /calls/{call_control_id}/actions/record_stop">client.calls.actions.<a href="./src/resources/calls/actions.ts">stopRecording</a>(callControlID, { ...params }) -> ActionStopRecordingResponse</code>
- <code title="post /calls/{call_control_id}/actions/refer">client.calls.actions.<a href="./src/resources/calls/actions.ts">refer</a>(callControlID, { ...params }) -> ActionReferResponse</code>
- <code title="post /calls/{call_control_id}/actions/reject">client.calls.actions.<a href="./src/resources/calls/actions.ts">reject</a>(callControlID, { ...params }) -> ActionRejectResponse</code>
- <code title="post /calls/{call_control_id}/actions/send_dtmf">client.calls.actions.<a href="./src/resources/calls/actions.ts">sendDtmf</a>(callControlID, { ...params }) -> ActionSendDtmfResponse</code>
- <code title="post /calls/{call_control_id}/actions/send_sip_info">client.calls.actions.<a href="./src/resources/calls/actions.ts">sendSipInfo</a>(callControlID, { ...params }) -> ActionSendSipInfoResponse</code>
- <code title="post /calls/{call_control_id}/actions/siprec_start">client.calls.actions.<a href="./src/resources/calls/actions.ts">startSiprec</a>(callControlID, { ...params }) -> ActionStartSiprecResponse</code>
- <code title="post /calls/{call_control_id}/actions/siprec_stop">client.calls.actions.<a href="./src/resources/calls/actions.ts">stopSiprec</a>(callControlID, { ...params }) -> ActionStopSiprecResponse</code>
- <code title="post /calls/{call_control_id}/actions/speak">client.calls.actions.<a href="./src/resources/calls/actions.ts">speak</a>(callControlID, { ...params }) -> ActionSpeakResponse</code>
- <code title="post /calls/{call_control_id}/actions/streaming_start">client.calls.actions.<a href="./src/resources/calls/actions.ts">startStreaming</a>(callControlID, { ...params }) -> ActionStartStreamingResponse</code>
- <code title="post /calls/{call_control_id}/actions/streaming_stop">client.calls.actions.<a href="./src/resources/calls/actions.ts">stopStreaming</a>(callControlID, { ...params }) -> ActionStopStreamingResponse</code>
- <code title="post /calls/{call_control_id}/actions/suppression_start">client.calls.actions.<a href="./src/resources/calls/actions.ts">startNoiseSuppression</a>(callControlID, { ...params }) -> ActionStartNoiseSuppressionResponse</code>
- <code title="post /calls/{call_control_id}/actions/suppression_stop">client.calls.actions.<a href="./src/resources/calls/actions.ts">stopNoiseSuppression</a>(callControlID, { ...params }) -> ActionStopNoiseSuppressionResponse</code>
- <code title="post /calls/{call_control_id}/actions/switch_supervisor_role">client.calls.actions.<a href="./src/resources/calls/actions.ts">switchSupervisorRole</a>(callControlID, { ...params }) -> ActionSwitchSupervisorRoleResponse</code>
- <code title="post /calls/{call_control_id}/actions/transcription_start">client.calls.actions.<a href="./src/resources/calls/actions.ts">startTranscription</a>(callControlID, { ...params }) -> ActionStartTranscriptionResponse</code>
- <code title="post /calls/{call_control_id}/actions/transcription_stop">client.calls.actions.<a href="./src/resources/calls/actions.ts">stopTranscription</a>(callControlID, { ...params }) -> ActionStopTranscriptionResponse</code>
- <code title="post /calls/{call_control_id}/actions/transfer">client.calls.actions.<a href="./src/resources/calls/actions.ts">transfer</a>(callControlID, { ...params }) -> ActionTransferResponse</code>
- <code title="post /calls/{call_control_id}/actions/ai_assistant_add_messages">client.calls.actions.<a href="./src/resources/calls/actions.ts">addAIAssistantMessages</a>(callControlID, { ...params }) -> ActionAddAIAssistantMessagesResponse</code>
- <code title="post /calls/{call_control_id}/actions/ai_assistant_join">client.calls.actions.<a href="./src/resources/calls/actions.ts">joinAIAssistant</a>(callControlID, { ...params }) -> ActionJoinAIAssistantResponse</code>
- <code title="post /calls/{call_control_id}/actions/conversation_relay_start">client.calls.actions.<a href="./src/resources/calls/actions.ts">startConversationRelay</a>(callControlID, { ...params }) -> ActionStartConversationRelayResponse</code>
- <code title="post /calls/{call_control_id}/actions/conversation_relay_stop">client.calls.actions.<a href="./src/resources/calls/actions.ts">stopConversationRelay</a>(callControlID, { ...params }) -> ActionStopConversationRelayResponse</code>
- <code title="post /calls/{call_control_id}/actions/pay">client.calls.actions.<a href="./src/resources/calls/actions.ts">pay</a>(callControlID, { ...params }) -> ActionPayResponse</code>

# ChannelZones

Types:

- <code><a href="./src/resources/channel-zones.ts">GcbChannelZone</a></code>

Methods:

- <code title="get /channel_zones">client.channelZones.<a href="./src/resources/channel-zones.ts">list</a>({ ...params }) -> GcbChannelZonesDefaultFlatPagination</code>
- <code title="put /channel_zones/{channel_zone_id}">client.channelZones.<a href="./src/resources/channel-zones.ts">update</a>(channelZoneID, { ...params }) -> GcbChannelZone</code>

# ChargesBreakdown

Types:

- <code><a href="./src/resources/charges-breakdown.ts">ChargesBreakdownRetrieveResponse</a></code>

Methods:

- <code title="get /charges_breakdown">client.chargesBreakdown.<a href="./src/resources/charges-breakdown.ts">retrieve</a>({ ...params }) -> ChargesBreakdownRetrieveResponse</code>

# ChargesSummary

Types:

- <code><a href="./src/resources/charges-summary.ts">MonthDetail</a></code>
- <code><a href="./src/resources/charges-summary.ts">ChargesSummaryRetrieveResponse</a></code>

Methods:

- <code title="get /charges_summary">client.chargesSummary.<a href="./src/resources/charges-summary.ts">retrieve</a>({ ...params }) -> ChargesSummaryRetrieveResponse</code>

# Comments

Types:

- <code><a href="./src/resources/comments.ts">Comment</a></code>
- <code><a href="./src/resources/comments.ts">CommentCreateResponse</a></code>
- <code><a href="./src/resources/comments.ts">CommentRetrieveResponse</a></code>
- <code><a href="./src/resources/comments.ts">CommentListResponse</a></code>
- <code><a href="./src/resources/comments.ts">CommentMarkAsReadResponse</a></code>

Methods:

- <code title="get /comments">client.comments.<a href="./src/resources/comments.ts">list</a>({ ...params }) -> CommentListResponse</code>
- <code title="post /comments">client.comments.<a href="./src/resources/comments.ts">create</a>({ ...params }) -> CommentCreateResponse</code>
- <code title="get /comments/{id}">client.comments.<a href="./src/resources/comments.ts">retrieve</a>(id) -> CommentRetrieveResponse</code>
- <code title="patch /comments/{id}/read">client.comments.<a href="./src/resources/comments.ts">markAsRead</a>(id) -> CommentMarkAsReadResponse</code>

# Conferences

Types:

- <code><a href="./src/resources/conferences/conferences.ts">Conference</a></code>
- <code><a href="./src/resources/conferences/conferences.ts">ConferenceParticipant</a></code>
- <code><a href="./src/resources/conferences/conferences.ts">ConferenceParticipantResource</a></code>
- <code><a href="./src/resources/conferences/conferences.ts">ConferenceCreateResponse</a></code>
- <code><a href="./src/resources/conferences/conferences.ts">ConferenceRetrieveResponse</a></code>
- <code><a href="./src/resources/conferences/conferences.ts">ConferenceListParticipantsResponse</a></code>

Methods:

- <code title="get /conferences">client.conferences.<a href="./src/resources/conferences/conferences.ts">list</a>({ ...params }) -> ConferencesDefaultFlatPagination</code>
- <code title="post /conferences">client.conferences.<a href="./src/resources/conferences/conferences.ts">create</a>({ ...params }) -> ConferenceCreateResponse</code>
- <code title="get /conferences/{conference_id}/participants">client.conferences.<a href="./src/resources/conferences/conferences.ts">listParticipants</a>(conferenceID, { ...params }) -> ConferenceListParticipantsResponsesDefaultFlatPagination</code>
- <code title="get /conferences/{id}">client.conferences.<a href="./src/resources/conferences/conferences.ts">retrieve</a>(id, { ...params }) -> ConferenceRetrieveResponse</code>
- <code title="get /conferences/{id}/participants/{participant_id}">client.conferences.<a href="./src/resources/conferences/conferences.ts">retrieveParticipant</a>(participantID, { ...params }) -> ConferenceParticipantResource</code>
- <code title="patch /conferences/{id}/participants/{participant_id}">client.conferences.<a href="./src/resources/conferences/conferences.ts">updateParticipant</a>(participantID, { ...params }) -> ConferenceParticipantResource</code>

## Actions

Types:

- <code><a href="./src/resources/conferences/actions.ts">ConferenceCommandResult</a></code>
- <code><a href="./src/resources/conferences/actions.ts">ConferenceRegion</a></code>
- <code><a href="./src/resources/conferences/actions.ts">UpdateConference</a></code>
- <code><a href="./src/resources/conferences/actions.ts">ActionUpdateResponse</a></code>
- <code><a href="./src/resources/conferences/actions.ts">ActionEndConferenceResponse</a></code>
- <code><a href="./src/resources/conferences/actions.ts">ActionGatherDtmfAudioResponse</a></code>
- <code><a href="./src/resources/conferences/actions.ts">ActionHoldResponse</a></code>
- <code><a href="./src/resources/conferences/actions.ts">ActionJoinResponse</a></code>
- <code><a href="./src/resources/conferences/actions.ts">ActionLeaveResponse</a></code>
- <code><a href="./src/resources/conferences/actions.ts">ActionMuteResponse</a></code>
- <code><a href="./src/resources/conferences/actions.ts">ActionPlayResponse</a></code>
- <code><a href="./src/resources/conferences/actions.ts">ActionRecordPauseResponse</a></code>
- <code><a href="./src/resources/conferences/actions.ts">ActionRecordResumeResponse</a></code>
- <code><a href="./src/resources/conferences/actions.ts">ActionRecordStartResponse</a></code>
- <code><a href="./src/resources/conferences/actions.ts">ActionRecordStopResponse</a></code>
- <code><a href="./src/resources/conferences/actions.ts">ActionSendDtmfResponse</a></code>
- <code><a href="./src/resources/conferences/actions.ts">ActionSpeakResponse</a></code>
- <code><a href="./src/resources/conferences/actions.ts">ActionStopResponse</a></code>
- <code><a href="./src/resources/conferences/actions.ts">ActionUnholdResponse</a></code>
- <code><a href="./src/resources/conferences/actions.ts">ActionUnmuteResponse</a></code>

Methods:

- <code title="post /conferences/{id}/actions/hold">client.conferences.actions.<a href="./src/resources/conferences/actions.ts">hold</a>(id, { ...params }) -> ActionHoldResponse</code>
- <code title="post /conferences/{id}/actions/join">client.conferences.actions.<a href="./src/resources/conferences/actions.ts">join</a>(id, { ...params }) -> ActionJoinResponse</code>
- <code title="post /conferences/{id}/actions/leave">client.conferences.actions.<a href="./src/resources/conferences/actions.ts">leave</a>(id, { ...params }) -> ActionLeaveResponse</code>
- <code title="post /conferences/{id}/actions/mute">client.conferences.actions.<a href="./src/resources/conferences/actions.ts">mute</a>(id, { ...params }) -> ActionMuteResponse</code>
- <code title="post /conferences/{id}/actions/play">client.conferences.actions.<a href="./src/resources/conferences/actions.ts">play</a>(id, { ...params }) -> ActionPlayResponse</code>
- <code title="post /conferences/{id}/actions/record_pause">client.conferences.actions.<a href="./src/resources/conferences/actions.ts">recordPause</a>(id, { ...params }) -> ActionRecordPauseResponse</code>
- <code title="post /conferences/{id}/actions/record_resume">client.conferences.actions.<a href="./src/resources/conferences/actions.ts">recordResume</a>(id, { ...params }) -> ActionRecordResumeResponse</code>
- <code title="post /conferences/{id}/actions/record_start">client.conferences.actions.<a href="./src/resources/conferences/actions.ts">recordStart</a>(id, { ...params }) -> ActionRecordStartResponse</code>
- <code title="post /conferences/{id}/actions/record_stop">client.conferences.actions.<a href="./src/resources/conferences/actions.ts">recordStop</a>(id, { ...params }) -> ActionRecordStopResponse</code>
- <code title="post /conferences/{id}/actions/speak">client.conferences.actions.<a href="./src/resources/conferences/actions.ts">speak</a>(id, { ...params }) -> ActionSpeakResponse</code>
- <code title="post /conferences/{id}/actions/stop">client.conferences.actions.<a href="./src/resources/conferences/actions.ts">stop</a>(id, { ...params }) -> ActionStopResponse</code>
- <code title="post /conferences/{id}/actions/unhold">client.conferences.actions.<a href="./src/resources/conferences/actions.ts">unhold</a>(id, { ...params }) -> ActionUnholdResponse</code>
- <code title="post /conferences/{id}/actions/unmute">client.conferences.actions.<a href="./src/resources/conferences/actions.ts">unmute</a>(id, { ...params }) -> ActionUnmuteResponse</code>
- <code title="post /conferences/{id}/actions/update">client.conferences.actions.<a href="./src/resources/conferences/actions.ts">update</a>(id, { ...params }) -> ActionUpdateResponse</code>
- <code title="post /conferences/{id}/actions/end">client.conferences.actions.<a href="./src/resources/conferences/actions.ts">endConference</a>(id, { ...params }) -> ActionEndConferenceResponse</code>
- <code title="post /conferences/{id}/actions/gather_using_audio">client.conferences.actions.<a href="./src/resources/conferences/actions.ts">gatherDtmfAudio</a>(id, { ...params }) -> ActionGatherDtmfAudioResponse</code>
- <code title="post /conferences/{id}/actions/send_dtmf">client.conferences.actions.<a href="./src/resources/conferences/actions.ts">sendDtmf</a>(id, { ...params }) -> ActionSendDtmfResponse</code>

# Connections

Types:

- <code><a href="./src/resources/connections.ts">Connection</a></code>
- <code><a href="./src/resources/connections.ts">ConnectionRetrieveResponse</a></code>
- <code><a href="./src/resources/connections.ts">ConnectionListActiveCallsResponse</a></code>
- <code><a href="./src/resources/connections.ts">ConnectionRetrieveCountResponse</a></code>

Methods:

- <code title="get /connections">client.connections.<a href="./src/resources/connections.ts">list</a>({ ...params }) -> ConnectionsDefaultFlatPagination</code>
- <code title="get /connections/{connection_id}/active_calls">client.connections.<a href="./src/resources/connections.ts">listActiveCalls</a>(connectionID, { ...params }) -> ConnectionListActiveCallsResponsesDefaultFlatPagination</code>
- <code title="get /connections/{id}">client.connections.<a href="./src/resources/connections.ts">retrieve</a>(id) -> ConnectionRetrieveResponse</code>
- <code title="get /connections/count">client.connections.<a href="./src/resources/connections.ts">retrieveCount</a>() -> ConnectionRetrieveCountResponse</code>

# CountryCoverage

Types:

- <code><a href="./src/resources/country-coverage.ts">CountryCoverage</a></code>
- <code><a href="./src/resources/country-coverage.ts">CountryCoverageRetrieveResponse</a></code>
- <code><a href="./src/resources/country-coverage.ts">CountryCoverageRetrieveCountryResponse</a></code>

Methods:

- <code title="get /country_coverage">client.countryCoverage.<a href="./src/resources/country-coverage.ts">retrieve</a>() -> CountryCoverageRetrieveResponse</code>
- <code title="get /country_coverage/countries/{country_code}">client.countryCoverage.<a href="./src/resources/country-coverage.ts">retrieveCountry</a>(countryCode) -> CountryCoverageRetrieveCountryResponse</code>

# CredentialConnections

Types:

- <code><a href="./src/resources/credential-connections/credential-connections.ts">AnchorsiteOverride</a></code>
- <code><a href="./src/resources/credential-connections/credential-connections.ts">ConnectionNoiseSuppression</a></code>
- <code><a href="./src/resources/credential-connections/credential-connections.ts">ConnectionRtcpSettings</a></code>
- <code><a href="./src/resources/credential-connections/credential-connections.ts">CredentialConnection</a></code>
- <code><a href="./src/resources/credential-connections/credential-connections.ts">CredentialInbound</a></code>
- <code><a href="./src/resources/credential-connections/credential-connections.ts">CredentialOutbound</a></code>
- <code><a href="./src/resources/credential-connections/credential-connections.ts">DtmfType</a></code>
- <code><a href="./src/resources/credential-connections/credential-connections.ts">EncryptedMedia</a></code>
- <code><a href="./src/resources/credential-connections/credential-connections.ts">CredentialConnectionCreateResponse</a></code>
- <code><a href="./src/resources/credential-connections/credential-connections.ts">CredentialConnectionRetrieveResponse</a></code>
- <code><a href="./src/resources/credential-connections/credential-connections.ts">CredentialConnectionUpdateResponse</a></code>
- <code><a href="./src/resources/credential-connections/credential-connections.ts">CredentialConnectionDeleteResponse</a></code>

Methods:

- <code title="get /credential_connections">client.credentialConnections.<a href="./src/resources/credential-connections/credential-connections.ts">list</a>({ ...params }) -> CredentialConnectionsDefaultFlatPagination</code>
- <code title="post /credential_connections">client.credentialConnections.<a href="./src/resources/credential-connections/credential-connections.ts">create</a>({ ...params }) -> CredentialConnectionCreateResponse</code>
- <code title="delete /credential_connections/{id}">client.credentialConnections.<a href="./src/resources/credential-connections/credential-connections.ts">delete</a>(id) -> CredentialConnectionDeleteResponse</code>
- <code title="get /credential_connections/{id}">client.credentialConnections.<a href="./src/resources/credential-connections/credential-connections.ts">retrieve</a>(id) -> CredentialConnectionRetrieveResponse</code>
- <code title="patch /credential_connections/{id}">client.credentialConnections.<a href="./src/resources/credential-connections/credential-connections.ts">update</a>(id, { ...params }) -> CredentialConnectionUpdateResponse</code>

## Actions

Types:

- <code><a href="./src/resources/credential-connections/actions.ts">ActionCheckRegistrationStatusResponse</a></code>

Methods:

- <code title="post /credential_connections/{id}/actions/check_registration_status">client.credentialConnections.actions.<a href="./src/resources/credential-connections/actions.ts">checkRegistrationStatus</a>(id) -> ActionCheckRegistrationStatusResponse</code>

# CustomStorageCredentials

Types:

- <code><a href="./src/resources/custom-storage-credentials.ts">AzureConfigurationData</a></code>
- <code><a href="./src/resources/custom-storage-credentials.ts">CredentialsResponse</a></code>
- <code><a href="./src/resources/custom-storage-credentials.ts">CustomStorageConfiguration</a></code>
- <code><a href="./src/resources/custom-storage-credentials.ts">GcsConfigurationData</a></code>
- <code><a href="./src/resources/custom-storage-credentials.ts">S3ConfigurationData</a></code>
- <code><a href="./src/resources/custom-storage-credentials.ts">S3GenericConfigurationData</a></code>

Methods:

- <code title="delete /custom_storage_credentials/{connection_id}">client.customStorageCredentials.<a href="./src/resources/custom-storage-credentials.ts">delete</a>(connectionID) -> void</code>
- <code title="get /custom_storage_credentials/{connection_id}">client.customStorageCredentials.<a href="./src/resources/custom-storage-credentials.ts">retrieve</a>(connectionID) -> CredentialsResponse</code>
- <code title="post /custom_storage_credentials/{connection_id}">client.customStorageCredentials.<a href="./src/resources/custom-storage-credentials.ts">create</a>(connectionID, { ...params }) -> CredentialsResponse</code>
- <code title="put /custom_storage_credentials/{connection_id}">client.customStorageCredentials.<a href="./src/resources/custom-storage-credentials.ts">update</a>(connectionID, { ...params }) -> CredentialsResponse</code>

# CustomerServiceRecords

Types:

- <code><a href="./src/resources/customer-service-records.ts">CustomerServiceRecord</a></code>
- <code><a href="./src/resources/customer-service-records.ts">CustomerServiceRecordCreateResponse</a></code>
- <code><a href="./src/resources/customer-service-records.ts">CustomerServiceRecordRetrieveResponse</a></code>
- <code><a href="./src/resources/customer-service-records.ts">CustomerServiceRecordVerifyPhoneNumberCoverageResponse</a></code>

Methods:

- <code title="get /porting/customer_service_records">client.customerServiceRecords.<a href="./src/resources/customer-service-records.ts">list</a>({ ...params }) -> CustomerServiceRecordsDefaultFlatPagination</code>
- <code title="post /porting/customer_service_records">client.customerServiceRecords.<a href="./src/resources/customer-service-records.ts">create</a>({ ...params }) -> CustomerServiceRecordCreateResponse</code>
- <code title="post /porting/customer_service_records/phone_number_coverages">client.customerServiceRecords.<a href="./src/resources/customer-service-records.ts">verifyPhoneNumberCoverage</a>({ ...params }) -> CustomerServiceRecordVerifyPhoneNumberCoverageResponse</code>
- <code title="get /porting/customer_service_records/{customer_service_record_id}">client.customerServiceRecords.<a href="./src/resources/customer-service-records.ts">retrieve</a>(customerServiceRecordID) -> CustomerServiceRecordRetrieveResponse</code>

# DetailRecords

Types:

- <code><a href="./src/resources/detail-records.ts">DetailRecordListResponse</a></code>

Methods:

- <code title="get /detail_records">client.detailRecords.<a href="./src/resources/detail-records.ts">list</a>({ ...params }) -> DetailRecordListResponsesDefaultFlatPagination</code>

# DialogflowConnections

Types:

- <code><a href="./src/resources/dialogflow-connections.ts">DialogflowConnectionResponse</a></code>

Methods:

- <code title="delete /dialogflow_connections/{connection_id}">client.dialogflowConnections.<a href="./src/resources/dialogflow-connections.ts">delete</a>(connectionID) -> void</code>
- <code title="get /dialogflow_connections/{connection_id}">client.dialogflowConnections.<a href="./src/resources/dialogflow-connections.ts">retrieve</a>(connectionID) -> DialogflowConnectionResponse</code>
- <code title="post /dialogflow_connections/{connection_id}">client.dialogflowConnections.<a href="./src/resources/dialogflow-connections.ts">create</a>(connectionID, { ...params }) -> DialogflowConnectionResponse</code>
- <code title="put /dialogflow_connections/{connection_id}">client.dialogflowConnections.<a href="./src/resources/dialogflow-connections.ts">update</a>(connectionID, { ...params }) -> DialogflowConnectionResponse</code>

# DocumentLinks

Types:

- <code><a href="./src/resources/document-links.ts">DocumentLinkListResponse</a></code>

Methods:

- <code title="get /document_links">client.documentLinks.<a href="./src/resources/document-links.ts">list</a>({ ...params }) -> DocumentLinkListResponsesDefaultFlatPagination</code>

# Documents

Types:

- <code><a href="./src/resources/documents.ts">DocServiceDocument</a></code>
- <code><a href="./src/resources/documents.ts">DocServiceRecord</a></code>
- <code><a href="./src/resources/documents.ts">DocumentRetrieveResponse</a></code>
- <code><a href="./src/resources/documents.ts">DocumentUpdateResponse</a></code>
- <code><a href="./src/resources/documents.ts">DocumentDeleteResponse</a></code>
- <code><a href="./src/resources/documents.ts">DocumentGenerateDownloadLinkResponse</a></code>
- <code><a href="./src/resources/documents.ts">DocumentUploadResponse</a></code>
- <code><a href="./src/resources/documents.ts">DocumentUploadJsonResponse</a></code>

Methods:

- <code title="get /documents">client.documents.<a href="./src/resources/documents.ts">list</a>({ ...params }) -> DocServiceDocumentsDefaultFlatPagination</code>
- <code title="post /documents?content-type=multipart">client.documents.<a href="./src/resources/documents.ts">upload</a>({ ...params }) -> DocumentUploadResponse</code>
- <code title="post /documents">client.documents.<a href="./src/resources/documents.ts">uploadJson</a>({ ...params }) -> DocumentUploadJsonResponse</code>
- <code title="delete /documents/{id}">client.documents.<a href="./src/resources/documents.ts">delete</a>(id) -> DocumentDeleteResponse</code>
- <code title="get /documents/{id}">client.documents.<a href="./src/resources/documents.ts">retrieve</a>(id) -> DocumentRetrieveResponse</code>
- <code title="patch /documents/{id}">client.documents.<a href="./src/resources/documents.ts">update</a>(documentID, { ...params }) -> DocumentUpdateResponse</code>
- <code title="get /documents/{id}/download">client.documents.<a href="./src/resources/documents.ts">download</a>(id) -> Response</code>
- <code title="get /documents/{id}/download_link">client.documents.<a href="./src/resources/documents.ts">generateDownloadLink</a>(id) -> DocumentGenerateDownloadLinkResponse</code>

# DynamicEmergencyAddresses

Types:

- <code><a href="./src/resources/dynamic-emergency-addresses.ts">DynamicEmergencyAddress</a></code>
- <code><a href="./src/resources/dynamic-emergency-addresses.ts">DynamicEmergencyAddressCreateResponse</a></code>
- <code><a href="./src/resources/dynamic-emergency-addresses.ts">DynamicEmergencyAddressRetrieveResponse</a></code>
- <code><a href="./src/resources/dynamic-emergency-addresses.ts">DynamicEmergencyAddressDeleteResponse</a></code>

Methods:

- <code title="get /dynamic_emergency_addresses">client.dynamicEmergencyAddresses.<a href="./src/resources/dynamic-emergency-addresses.ts">list</a>({ ...params }) -> DynamicEmergencyAddressesDefaultFlatPagination</code>
- <code title="post /dynamic_emergency_addresses">client.dynamicEmergencyAddresses.<a href="./src/resources/dynamic-emergency-addresses.ts">create</a>({ ...params }) -> DynamicEmergencyAddressCreateResponse</code>
- <code title="delete /dynamic_emergency_addresses/{id}">client.dynamicEmergencyAddresses.<a href="./src/resources/dynamic-emergency-addresses.ts">delete</a>(id) -> DynamicEmergencyAddressDeleteResponse</code>
- <code title="get /dynamic_emergency_addresses/{id}">client.dynamicEmergencyAddresses.<a href="./src/resources/dynamic-emergency-addresses.ts">retrieve</a>(id) -> DynamicEmergencyAddressRetrieveResponse</code>

# DynamicEmergencyEndpoints

Types:

- <code><a href="./src/resources/dynamic-emergency-endpoints.ts">DynamicEmergencyEndpoint</a></code>
- <code><a href="./src/resources/dynamic-emergency-endpoints.ts">DynamicEmergencyEndpointCreateResponse</a></code>
- <code><a href="./src/resources/dynamic-emergency-endpoints.ts">DynamicEmergencyEndpointRetrieveResponse</a></code>
- <code><a href="./src/resources/dynamic-emergency-endpoints.ts">DynamicEmergencyEndpointDeleteResponse</a></code>

Methods:

- <code title="get /dynamic_emergency_endpoints">client.dynamicEmergencyEndpoints.<a href="./src/resources/dynamic-emergency-endpoints.ts">list</a>({ ...params }) -> DynamicEmergencyEndpointsDefaultFlatPagination</code>
- <code title="post /dynamic_emergency_endpoints">client.dynamicEmergencyEndpoints.<a href="./src/resources/dynamic-emergency-endpoints.ts">create</a>({ ...params }) -> DynamicEmergencyEndpointCreateResponse</code>
- <code title="delete /dynamic_emergency_endpoints/{id}">client.dynamicEmergencyEndpoints.<a href="./src/resources/dynamic-emergency-endpoints.ts">delete</a>(id) -> DynamicEmergencyEndpointDeleteResponse</code>
- <code title="get /dynamic_emergency_endpoints/{id}">client.dynamicEmergencyEndpoints.<a href="./src/resources/dynamic-emergency-endpoints.ts">retrieve</a>(id) -> DynamicEmergencyEndpointRetrieveResponse</code>

# ExternalConnections

Types:

- <code><a href="./src/resources/external-connections/external-connections.ts">ExternalConnection</a></code>
- <code><a href="./src/resources/external-connections/external-connections.ts">ExternalVoiceIntegrationsPaginationMeta</a></code>
- <code><a href="./src/resources/external-connections/external-connections.ts">ExternalConnectionCreateResponse</a></code>
- <code><a href="./src/resources/external-connections/external-connections.ts">ExternalConnectionRetrieveResponse</a></code>
- <code><a href="./src/resources/external-connections/external-connections.ts">ExternalConnectionUpdateResponse</a></code>
- <code><a href="./src/resources/external-connections/external-connections.ts">ExternalConnectionDeleteResponse</a></code>
- <code><a href="./src/resources/external-connections/external-connections.ts">ExternalConnectionUpdateLocationResponse</a></code>

Methods:

- <code title="get /external_connections">client.externalConnections.<a href="./src/resources/external-connections/external-connections.ts">list</a>({ ...params }) -> ExternalConnectionsDefaultFlatPagination</code>
- <code title="post /external_connections">client.externalConnections.<a href="./src/resources/external-connections/external-connections.ts">create</a>({ ...params }) -> ExternalConnectionCreateResponse</code>
- <code title="delete /external_connections/{id}">client.externalConnections.<a href="./src/resources/external-connections/external-connections.ts">delete</a>(id) -> ExternalConnectionDeleteResponse</code>
- <code title="get /external_connections/{id}">client.externalConnections.<a href="./src/resources/external-connections/external-connections.ts">retrieve</a>(id) -> ExternalConnectionRetrieveResponse</code>
- <code title="patch /external_connections/{id}">client.externalConnections.<a href="./src/resources/external-connections/external-connections.ts">update</a>(id, { ...params }) -> ExternalConnectionUpdateResponse</code>
- <code title="patch /external_connections/{id}/locations/{location_id}">client.externalConnections.<a href="./src/resources/external-connections/external-connections.ts">updateLocation</a>(locationID, { ...params }) -> ExternalConnectionUpdateLocationResponse</code>

## LogMessages

Types:

- <code><a href="./src/resources/external-connections/log-messages.ts">LogMessage</a></code>
- <code><a href="./src/resources/external-connections/log-messages.ts">LogMessageRetrieveResponse</a></code>
- <code><a href="./src/resources/external-connections/log-messages.ts">LogMessageDismissResponse</a></code>

Methods:

- <code title="get /external_connections/log_messages">client.externalConnections.logMessages.<a href="./src/resources/external-connections/log-messages.ts">list</a>({ ...params }) -> LogMessagesDefaultPaginationForLogMessages</code>
- <code title="delete /external_connections/log_messages/{id}">client.externalConnections.logMessages.<a href="./src/resources/external-connections/log-messages.ts">dismiss</a>(id) -> LogMessageDismissResponse</code>
- <code title="get /external_connections/log_messages/{id}">client.externalConnections.logMessages.<a href="./src/resources/external-connections/log-messages.ts">retrieve</a>(id) -> LogMessageRetrieveResponse</code>

## CivicAddresses

Types:

- <code><a href="./src/resources/external-connections/civic-addresses.ts">CivicAddress</a></code>
- <code><a href="./src/resources/external-connections/civic-addresses.ts">Location</a></code>
- <code><a href="./src/resources/external-connections/civic-addresses.ts">CivicAddressRetrieveResponse</a></code>
- <code><a href="./src/resources/external-connections/civic-addresses.ts">CivicAddressListResponse</a></code>

Methods:

- <code title="get /external_connections/{id}/civic_addresses">client.externalConnections.civicAddresses.<a href="./src/resources/external-connections/civic-addresses.ts">list</a>(id, { ...params }) -> CivicAddressListResponse</code>
- <code title="get /external_connections/{id}/civic_addresses/{address_id}">client.externalConnections.civicAddresses.<a href="./src/resources/external-connections/civic-addresses.ts">retrieve</a>(addressID, { ...params }) -> CivicAddressRetrieveResponse</code>

## PhoneNumbers

Types:

- <code><a href="./src/resources/external-connections/phone-numbers.ts">ExternalConnectionPhoneNumber</a></code>
- <code><a href="./src/resources/external-connections/phone-numbers.ts">PhoneNumberRetrieveResponse</a></code>
- <code><a href="./src/resources/external-connections/phone-numbers.ts">PhoneNumberUpdateResponse</a></code>

Methods:

- <code title="get /external_connections/{id}/phone_numbers">client.externalConnections.phoneNumbers.<a href="./src/resources/external-connections/phone-numbers.ts">list</a>(id, { ...params }) -> ExternalConnectionPhoneNumbersDefaultFlatPagination</code>
- <code title="get /external_connections/{id}/phone_numbers/{phone_number_id}">client.externalConnections.phoneNumbers.<a href="./src/resources/external-connections/phone-numbers.ts">retrieve</a>(phoneNumberID, { ...params }) -> PhoneNumberRetrieveResponse</code>
- <code title="patch /external_connections/{id}/phone_numbers/{phone_number_id}">client.externalConnections.phoneNumbers.<a href="./src/resources/external-connections/phone-numbers.ts">update</a>(phoneNumberID, { ...params }) -> PhoneNumberUpdateResponse</code>

## Releases

Types:

- <code><a href="./src/resources/external-connections/releases.ts">Release</a></code>
- <code><a href="./src/resources/external-connections/releases.ts">TnReleaseEntry</a></code>
- <code><a href="./src/resources/external-connections/releases.ts">ReleaseRetrieveResponse</a></code>

Methods:

- <code title="get /external_connections/{id}/releases">client.externalConnections.releases.<a href="./src/resources/external-connections/releases.ts">list</a>(id, { ...params }) -> ReleasesDefaultFlatPagination</code>
- <code title="get /external_connections/{id}/releases/{release_id}">client.externalConnections.releases.<a href="./src/resources/external-connections/releases.ts">retrieve</a>(releaseID, { ...params }) -> ReleaseRetrieveResponse</code>

## Uploads

Types:

- <code><a href="./src/resources/external-connections/uploads.ts">TnUploadEntry</a></code>
- <code><a href="./src/resources/external-connections/uploads.ts">Upload</a></code>
- <code><a href="./src/resources/external-connections/uploads.ts">UploadCreateResponse</a></code>
- <code><a href="./src/resources/external-connections/uploads.ts">UploadRetrieveResponse</a></code>
- <code><a href="./src/resources/external-connections/uploads.ts">UploadPendingCountResponse</a></code>
- <code><a href="./src/resources/external-connections/uploads.ts">UploadRefreshStatusResponse</a></code>
- <code><a href="./src/resources/external-connections/uploads.ts">UploadRetryResponse</a></code>

Methods:

- <code title="get /external_connections/{id}/uploads">client.externalConnections.uploads.<a href="./src/resources/external-connections/uploads.ts">list</a>(id, { ...params }) -> UploadsDefaultFlatPagination</code>
- <code title="post /external_connections/{id}/uploads">client.externalConnections.uploads.<a href="./src/resources/external-connections/uploads.ts">create</a>(id, { ...params }) -> UploadCreateResponse</code>
- <code title="post /external_connections/{id}/uploads/refresh">client.externalConnections.uploads.<a href="./src/resources/external-connections/uploads.ts">refreshStatus</a>(id) -> UploadRefreshStatusResponse</code>
- <code title="get /external_connections/{id}/uploads/status">client.externalConnections.uploads.<a href="./src/resources/external-connections/uploads.ts">pendingCount</a>(id) -> UploadPendingCountResponse</code>
- <code title="get /external_connections/{id}/uploads/{ticket_id}">client.externalConnections.uploads.<a href="./src/resources/external-connections/uploads.ts">retrieve</a>(ticketID, { ...params }) -> UploadRetrieveResponse</code>
- <code title="post /external_connections/{id}/uploads/{ticket_id}/retry">client.externalConnections.uploads.<a href="./src/resources/external-connections/uploads.ts">retry</a>(ticketID, { ...params }) -> UploadRetryResponse</code>

# FaxApplications

Types:

- <code><a href="./src/resources/fax-applications.ts">FaxApplication</a></code>
- <code><a href="./src/resources/fax-applications.ts">FaxApplicationCreateResponse</a></code>
- <code><a href="./src/resources/fax-applications.ts">FaxApplicationRetrieveResponse</a></code>
- <code><a href="./src/resources/fax-applications.ts">FaxApplicationUpdateResponse</a></code>
- <code><a href="./src/resources/fax-applications.ts">FaxApplicationDeleteResponse</a></code>

Methods:

- <code title="get /fax_applications">client.faxApplications.<a href="./src/resources/fax-applications.ts">list</a>({ ...params }) -> FaxApplicationsDefaultFlatPagination</code>
- <code title="post /fax_applications">client.faxApplications.<a href="./src/resources/fax-applications.ts">create</a>({ ...params }) -> FaxApplicationCreateResponse</code>
- <code title="delete /fax_applications/{id}">client.faxApplications.<a href="./src/resources/fax-applications.ts">delete</a>(id) -> FaxApplicationDeleteResponse</code>
- <code title="get /fax_applications/{id}">client.faxApplications.<a href="./src/resources/fax-applications.ts">retrieve</a>(id) -> FaxApplicationRetrieveResponse</code>
- <code title="patch /fax_applications/{id}">client.faxApplications.<a href="./src/resources/fax-applications.ts">update</a>(id, { ...params }) -> FaxApplicationUpdateResponse</code>

# Faxes

Types:

- <code><a href="./src/resources/faxes/faxes.ts">Fax</a></code>
- <code><a href="./src/resources/faxes/faxes.ts">Quality</a></code>
- <code><a href="./src/resources/faxes/faxes.ts">FaxCreateResponse</a></code>
- <code><a href="./src/resources/faxes/faxes.ts">FaxRetrieveResponse</a></code>

Methods:

- <code title="get /faxes">client.faxes.<a href="./src/resources/faxes/faxes.ts">list</a>({ ...params }) -> FaxesDefaultFlatPagination</code>
- <code title="post /faxes">client.faxes.<a href="./src/resources/faxes/faxes.ts">create</a>({ ...params }) -> FaxCreateResponse</code>
- <code title="delete /faxes/{id}">client.faxes.<a href="./src/resources/faxes/faxes.ts">delete</a>(id) -> void</code>
- <code title="get /faxes/{id}">client.faxes.<a href="./src/resources/faxes/faxes.ts">retrieve</a>(id) -> FaxRetrieveResponse</code>

## Actions

Types:

- <code><a href="./src/resources/faxes/actions.ts">ActionCancelResponse</a></code>
- <code><a href="./src/resources/faxes/actions.ts">ActionRefreshResponse</a></code>

Methods:

- <code title="post /faxes/{id}/actions/cancel">client.faxes.actions.<a href="./src/resources/faxes/actions.ts">cancel</a>(id) -> ActionCancelResponse</code>
- <code title="post /faxes/{id}/actions/refresh">client.faxes.actions.<a href="./src/resources/faxes/actions.ts">refresh</a>(id) -> ActionRefreshResponse</code>

# FqdnConnections

Types:

- <code><a href="./src/resources/fqdn-connections/fqdn-connections.ts">FqdnConnection</a></code>
- <code><a href="./src/resources/fqdn-connections/fqdn-connections.ts">InboundFqdn</a></code>
- <code><a href="./src/resources/fqdn-connections/fqdn-connections.ts">OutboundFqdn</a></code>
- <code><a href="./src/resources/fqdn-connections/fqdn-connections.ts">TransportProtocol</a></code>
- <code><a href="./src/resources/fqdn-connections/fqdn-connections.ts">WebhookAPIVersion</a></code>
- <code><a href="./src/resources/fqdn-connections/fqdn-connections.ts">FqdnConnectionCreateResponse</a></code>
- <code><a href="./src/resources/fqdn-connections/fqdn-connections.ts">FqdnConnectionRetrieveResponse</a></code>
- <code><a href="./src/resources/fqdn-connections/fqdn-connections.ts">FqdnConnectionUpdateResponse</a></code>
- <code><a href="./src/resources/fqdn-connections/fqdn-connections.ts">FqdnConnectionDeleteResponse</a></code>

Methods:

- <code title="get /fqdn_connections">client.fqdnConnections.<a href="./src/resources/fqdn-connections/fqdn-connections.ts">list</a>({ ...params }) -> FqdnConnectionsDefaultFlatPagination</code>
- <code title="post /fqdn_connections">client.fqdnConnections.<a href="./src/resources/fqdn-connections/fqdn-connections.ts">create</a>({ ...params }) -> FqdnConnectionCreateResponse</code>
- <code title="delete /fqdn_connections/{id}">client.fqdnConnections.<a href="./src/resources/fqdn-connections/fqdn-connections.ts">delete</a>(id) -> FqdnConnectionDeleteResponse</code>
- <code title="get /fqdn_connections/{id}">client.fqdnConnections.<a href="./src/resources/fqdn-connections/fqdn-connections.ts">retrieve</a>(id) -> FqdnConnectionRetrieveResponse</code>
- <code title="patch /fqdn_connections/{id}">client.fqdnConnections.<a href="./src/resources/fqdn-connections/fqdn-connections.ts">update</a>(id, { ...params }) -> FqdnConnectionUpdateResponse</code>

## FqdnAuthentication

Types:

- <code><a href="./src/resources/fqdn-connections/fqdn-authentication.ts">FqdnAuthentication</a></code>
- <code><a href="./src/resources/fqdn-connections/fqdn-authentication.ts">FqdnAuthenticationListResponse</a></code>
- <code><a href="./src/resources/fqdn-connections/fqdn-authentication.ts">FqdnAuthenticationPatchAllResponse</a></code>

Methods:

- <code title="get /fqdn_connections/{fqdn_connection_id}/fqdn_authentication">client.fqdnConnections.fqdnAuthentication.<a href="./src/resources/fqdn-connections/fqdn-authentication.ts">list</a>(fqdnConnectionID) -> FqdnAuthenticationListResponse</code>
- <code title="patch /fqdn_connections/{fqdn_connection_id}/fqdn_authentication">client.fqdnConnections.fqdnAuthentication.<a href="./src/resources/fqdn-connections/fqdn-authentication.ts">patchAll</a>(fqdnConnectionID, { ...params }) -> FqdnAuthenticationPatchAllResponse</code>

# Fqdns

Types:

- <code><a href="./src/resources/fqdns.ts">Fqdn</a></code>
- <code><a href="./src/resources/fqdns.ts">FqdnCreateResponse</a></code>
- <code><a href="./src/resources/fqdns.ts">FqdnRetrieveResponse</a></code>
- <code><a href="./src/resources/fqdns.ts">FqdnUpdateResponse</a></code>
- <code><a href="./src/resources/fqdns.ts">FqdnDeleteResponse</a></code>

Methods:

- <code title="get /fqdns">client.fqdns.<a href="./src/resources/fqdns.ts">list</a>({ ...params }) -> FqdnsDefaultFlatPagination</code>
- <code title="post /fqdns">client.fqdns.<a href="./src/resources/fqdns.ts">create</a>({ ...params }) -> FqdnCreateResponse</code>
- <code title="delete /fqdns/{id}">client.fqdns.<a href="./src/resources/fqdns.ts">delete</a>(id) -> FqdnDeleteResponse</code>
- <code title="get /fqdns/{id}">client.fqdns.<a href="./src/resources/fqdns.ts">retrieve</a>(id) -> FqdnRetrieveResponse</code>
- <code title="patch /fqdns/{id}">client.fqdns.<a href="./src/resources/fqdns.ts">update</a>(id, { ...params }) -> FqdnUpdateResponse</code>

# GlobalIPAllowedPorts

Types:

- <code><a href="./src/resources/global-ip-allowed-ports.ts">GlobalIPAllowedPortListResponse</a></code>

Methods:

- <code title="get /global_ip_allowed_ports">client.globalIPAllowedPorts.<a href="./src/resources/global-ip-allowed-ports.ts">list</a>() -> GlobalIPAllowedPortListResponse</code>

# GlobalIPAssignments

Types:

- <code><a href="./src/resources/global-ip-assignments.ts">GlobalIPAssignment</a></code>
- <code><a href="./src/resources/global-ip-assignments.ts">Record</a></code>
- <code><a href="./src/resources/global-ip-assignments.ts">GlobalIPAssignmentCreateResponse</a></code>
- <code><a href="./src/resources/global-ip-assignments.ts">GlobalIPAssignmentRetrieveResponse</a></code>
- <code><a href="./src/resources/global-ip-assignments.ts">GlobalIPAssignmentUpdateResponse</a></code>
- <code><a href="./src/resources/global-ip-assignments.ts">GlobalIPAssignmentDeleteResponse</a></code>

Methods:

- <code title="get /global_ip_assignments">client.globalIPAssignments.<a href="./src/resources/global-ip-assignments.ts">list</a>({ ...params }) -> GlobalIPAssignmentsDefaultFlatPagination</code>
- <code title="post /global_ip_assignments">client.globalIPAssignments.<a href="./src/resources/global-ip-assignments.ts">create</a>() -> GlobalIPAssignmentCreateResponse</code>
- <code title="delete /global_ip_assignments/{id}">client.globalIPAssignments.<a href="./src/resources/global-ip-assignments.ts">delete</a>(id) -> GlobalIPAssignmentDeleteResponse</code>
- <code title="get /global_ip_assignments/{id}">client.globalIPAssignments.<a href="./src/resources/global-ip-assignments.ts">retrieve</a>(id) -> GlobalIPAssignmentRetrieveResponse</code>
- <code title="patch /global_ip_assignments/{id}">client.globalIPAssignments.<a href="./src/resources/global-ip-assignments.ts">update</a>(globalIPAssignmentID, { ...params }) -> GlobalIPAssignmentUpdateResponse</code>

# GlobalIPAssignmentsUsage

Types:

- <code><a href="./src/resources/global-ip-assignments-usage.ts">GlobalIPAssignmentsUsageRetrieveResponse</a></code>

Methods:

- <code title="get /global_ip_assignments/usage">client.globalIPAssignmentsUsage.<a href="./src/resources/global-ip-assignments-usage.ts">retrieve</a>({ ...params }) -> GlobalIPAssignmentsUsageRetrieveResponse</code>

# GlobalIPHealthCheckTypes

Types:

- <code><a href="./src/resources/global-ip-health-check-types.ts">GlobalIPHealthCheckTypeListResponse</a></code>

Methods:

- <code title="get /global_ip_health_check_types">client.globalIPHealthCheckTypes.<a href="./src/resources/global-ip-health-check-types.ts">list</a>() -> GlobalIPHealthCheckTypeListResponse</code>

# GlobalIPHealthChecks

Types:

- <code><a href="./src/resources/global-ip-health-checks.ts">GlobalIPHealthCheck</a></code>
- <code><a href="./src/resources/global-ip-health-checks.ts">GlobalIPHealthCheckCreateResponse</a></code>
- <code><a href="./src/resources/global-ip-health-checks.ts">GlobalIPHealthCheckRetrieveResponse</a></code>
- <code><a href="./src/resources/global-ip-health-checks.ts">GlobalIPHealthCheckDeleteResponse</a></code>

Methods:

- <code title="get /global_ip_health_checks">client.globalIPHealthChecks.<a href="./src/resources/global-ip-health-checks.ts">list</a>({ ...params }) -> GlobalIPHealthChecksDefaultFlatPagination</code>
- <code title="post /global_ip_health_checks">client.globalIPHealthChecks.<a href="./src/resources/global-ip-health-checks.ts">create</a>({ ...params }) -> GlobalIPHealthCheckCreateResponse</code>
- <code title="delete /global_ip_health_checks/{id}">client.globalIPHealthChecks.<a href="./src/resources/global-ip-health-checks.ts">delete</a>(id) -> GlobalIPHealthCheckDeleteResponse</code>
- <code title="get /global_ip_health_checks/{id}">client.globalIPHealthChecks.<a href="./src/resources/global-ip-health-checks.ts">retrieve</a>(id) -> GlobalIPHealthCheckRetrieveResponse</code>

# GlobalIPLatency

Types:

- <code><a href="./src/resources/global-ip-latency.ts">GlobalIPLatencyRetrieveResponse</a></code>

Methods:

- <code title="get /global_ip_latency">client.globalIPLatency.<a href="./src/resources/global-ip-latency.ts">retrieve</a>({ ...params }) -> GlobalIPLatencyRetrieveResponse</code>

# GlobalIPProtocols

Types:

- <code><a href="./src/resources/global-ip-protocols.ts">GlobalIPProtocolListResponse</a></code>

Methods:

- <code title="get /global_ip_protocols">client.globalIPProtocols.<a href="./src/resources/global-ip-protocols.ts">list</a>() -> GlobalIPProtocolListResponse</code>

# GlobalIPs

Types:

- <code><a href="./src/resources/global-ips.ts">GlobalIP</a></code>
- <code><a href="./src/resources/global-ips.ts">GlobalIPCreateResponse</a></code>
- <code><a href="./src/resources/global-ips.ts">GlobalIPRetrieveResponse</a></code>
- <code><a href="./src/resources/global-ips.ts">GlobalIPDeleteResponse</a></code>

Methods:

- <code title="get /global_ips">client.globalIPs.<a href="./src/resources/global-ips.ts">list</a>({ ...params }) -> GlobalIPsDefaultFlatPagination</code>
- <code title="post /global_ips">client.globalIPs.<a href="./src/resources/global-ips.ts">create</a>({ ...params }) -> GlobalIPCreateResponse</code>
- <code title="delete /global_ips/{id}">client.globalIPs.<a href="./src/resources/global-ips.ts">delete</a>(id) -> GlobalIPDeleteResponse</code>
- <code title="get /global_ips/{id}">client.globalIPs.<a href="./src/resources/global-ips.ts">retrieve</a>(id) -> GlobalIPRetrieveResponse</code>

# InboundChannels

Types:

- <code><a href="./src/resources/inbound-channels.ts">InboundChannelUpdateResponse</a></code>
- <code><a href="./src/resources/inbound-channels.ts">InboundChannelListResponse</a></code>

Methods:

- <code title="get /inbound_channels">client.inboundChannels.<a href="./src/resources/inbound-channels.ts">list</a>() -> InboundChannelListResponse</code>
- <code title="patch /inbound_channels">client.inboundChannels.<a href="./src/resources/inbound-channels.ts">update</a>({ ...params }) -> InboundChannelUpdateResponse</code>

# IntegrationSecrets

Types:

- <code><a href="./src/resources/integration-secrets.ts">IntegrationSecret</a></code>
- <code><a href="./src/resources/integration-secrets.ts">IntegrationSecretCreateResponse</a></code>

Methods:

- <code title="get /integration_secrets">client.integrationSecrets.<a href="./src/resources/integration-secrets.ts">list</a>({ ...params }) -> IntegrationSecretsDefaultFlatPagination</code>
- <code title="post /integration_secrets">client.integrationSecrets.<a href="./src/resources/integration-secrets.ts">create</a>({ ...params }) -> IntegrationSecretCreateResponse</code>
- <code title="delete /integration_secrets/{id}">client.integrationSecrets.<a href="./src/resources/integration-secrets.ts">delete</a>(id) -> void</code>

# InventoryCoverage

Types:

- <code><a href="./src/resources/inventory-coverage.ts">InventoryCoverageListResponse</a></code>

Methods:

- <code title="get /inventory_coverage">client.inventoryCoverage.<a href="./src/resources/inventory-coverage.ts">list</a>({ ...params }) -> InventoryCoverageListResponse</code>

# Invoices

Types:

- <code><a href="./src/resources/invoices.ts">InvoiceRetrieveResponse</a></code>
- <code><a href="./src/resources/invoices.ts">InvoiceListResponse</a></code>

Methods:

- <code title="get /invoices">client.invoices.<a href="./src/resources/invoices.ts">list</a>({ ...params }) -> InvoiceListResponsesDefaultFlatPagination</code>
- <code title="get /invoices/{id}">client.invoices.<a href="./src/resources/invoices.ts">retrieve</a>(id, { ...params }) -> InvoiceRetrieveResponse</code>

# IPConnections

Types:

- <code><a href="./src/resources/ip-connections.ts">InboundIP</a></code>
- <code><a href="./src/resources/ip-connections.ts">IPConnection</a></code>
- <code><a href="./src/resources/ip-connections.ts">OutboundIP</a></code>
- <code><a href="./src/resources/ip-connections.ts">IPConnectionCreateResponse</a></code>
- <code><a href="./src/resources/ip-connections.ts">IPConnectionRetrieveResponse</a></code>
- <code><a href="./src/resources/ip-connections.ts">IPConnectionUpdateResponse</a></code>
- <code><a href="./src/resources/ip-connections.ts">IPConnectionDeleteResponse</a></code>

Methods:

- <code title="get /ip_connections">client.ipConnections.<a href="./src/resources/ip-connections.ts">list</a>({ ...params }) -> IPConnectionsDefaultFlatPagination</code>
- <code title="post /ip_connections">client.ipConnections.<a href="./src/resources/ip-connections.ts">create</a>({ ...params }) -> IPConnectionCreateResponse</code>
- <code title="delete /ip_connections/{id}">client.ipConnections.<a href="./src/resources/ip-connections.ts">delete</a>(id) -> IPConnectionDeleteResponse</code>
- <code title="get /ip_connections/{id}">client.ipConnections.<a href="./src/resources/ip-connections.ts">retrieve</a>(id) -> IPConnectionRetrieveResponse</code>
- <code title="patch /ip_connections/{id}">client.ipConnections.<a href="./src/resources/ip-connections.ts">update</a>(id, { ...params }) -> IPConnectionUpdateResponse</code>

# IPs

Types:

- <code><a href="./src/resources/ips.ts">IP</a></code>
- <code><a href="./src/resources/ips.ts">IPCreateResponse</a></code>
- <code><a href="./src/resources/ips.ts">IPRetrieveResponse</a></code>
- <code><a href="./src/resources/ips.ts">IPUpdateResponse</a></code>
- <code><a href="./src/resources/ips.ts">IPDeleteResponse</a></code>

Methods:

- <code title="get /ips">client.ips.<a href="./src/resources/ips.ts">list</a>({ ...params }) -> IPsDefaultFlatPagination</code>
- <code title="post /ips">client.ips.<a href="./src/resources/ips.ts">create</a>({ ...params }) -> IPCreateResponse</code>
- <code title="delete /ips/{id}">client.ips.<a href="./src/resources/ips.ts">delete</a>(id) -> IPDeleteResponse</code>
- <code title="get /ips/{id}">client.ips.<a href="./src/resources/ips.ts">retrieve</a>(id) -> IPRetrieveResponse</code>
- <code title="patch /ips/{id}">client.ips.<a href="./src/resources/ips.ts">update</a>(id, { ...params }) -> IPUpdateResponse</code>

# LedgerBillingGroupReports

Types:

- <code><a href="./src/resources/ledger-billing-group-reports.ts">LedgerBillingGroupReport</a></code>
- <code><a href="./src/resources/ledger-billing-group-reports.ts">LedgerBillingGroupReportCreateResponse</a></code>
- <code><a href="./src/resources/ledger-billing-group-reports.ts">LedgerBillingGroupReportRetrieveResponse</a></code>

Methods:

- <code title="post /ledger_billing_group_reports">client.ledgerBillingGroupReports.<a href="./src/resources/ledger-billing-group-reports.ts">create</a>({ ...params }) -> LedgerBillingGroupReportCreateResponse</code>
- <code title="get /ledger_billing_group_reports/{id}">client.ledgerBillingGroupReports.<a href="./src/resources/ledger-billing-group-reports.ts">retrieve</a>(id) -> LedgerBillingGroupReportRetrieveResponse</code>

# List

Types:

- <code><a href="./src/resources/list.ts">ListRetrieveAllResponse</a></code>
- <code><a href="./src/resources/list.ts">ListRetrieveByZoneResponse</a></code>

Methods:

- <code title="get /list">client.list.<a href="./src/resources/list.ts">retrieveAll</a>() -> ListRetrieveAllResponse</code>
- <code title="get /list/{channel_zone_id}">client.list.<a href="./src/resources/list.ts">retrieveByZone</a>(channelZoneID) -> ListRetrieveByZoneResponse</code>

# ManagedAccounts

Types:

- <code><a href="./src/resources/managed-accounts/managed-accounts.ts">ManagedAccount</a></code>
- <code><a href="./src/resources/managed-accounts/managed-accounts.ts">ManagedAccountBalance</a></code>
- <code><a href="./src/resources/managed-accounts/managed-accounts.ts">ManagedAccountCreateResponse</a></code>
- <code><a href="./src/resources/managed-accounts/managed-accounts.ts">ManagedAccountRetrieveResponse</a></code>
- <code><a href="./src/resources/managed-accounts/managed-accounts.ts">ManagedAccountUpdateResponse</a></code>
- <code><a href="./src/resources/managed-accounts/managed-accounts.ts">ManagedAccountListResponse</a></code>
- <code><a href="./src/resources/managed-accounts/managed-accounts.ts">ManagedAccountGetAllocatableGlobalOutboundChannelsResponse</a></code>
- <code><a href="./src/resources/managed-accounts/managed-accounts.ts">ManagedAccountUpdateGlobalChannelLimitResponse</a></code>

Methods:

- <code title="get /managed_accounts">client.managedAccounts.<a href="./src/resources/managed-accounts/managed-accounts.ts">list</a>({ ...params }) -> ManagedAccountListResponsesDefaultFlatPagination</code>
- <code title="post /managed_accounts">client.managedAccounts.<a href="./src/resources/managed-accounts/managed-accounts.ts">create</a>({ ...params }) -> ManagedAccountCreateResponse</code>
- <code title="get /managed_accounts/allocatable_global_outbound_channels">client.managedAccounts.<a href="./src/resources/managed-accounts/managed-accounts.ts">getAllocatableGlobalOutboundChannels</a>() -> ManagedAccountGetAllocatableGlobalOutboundChannelsResponse</code>
- <code title="get /managed_accounts/{id}">client.managedAccounts.<a href="./src/resources/managed-accounts/managed-accounts.ts">retrieve</a>(id) -> ManagedAccountRetrieveResponse</code>
- <code title="patch /managed_accounts/{id}">client.managedAccounts.<a href="./src/resources/managed-accounts/managed-accounts.ts">update</a>(id, { ...params }) -> ManagedAccountUpdateResponse</code>
- <code title="patch /managed_accounts/{id}/update_global_channel_limit">client.managedAccounts.<a href="./src/resources/managed-accounts/managed-accounts.ts">updateGlobalChannelLimit</a>(id, { ...params }) -> ManagedAccountUpdateGlobalChannelLimitResponse</code>

## Actions

Types:

- <code><a href="./src/resources/managed-accounts/actions.ts">ActionDisableResponse</a></code>
- <code><a href="./src/resources/managed-accounts/actions.ts">ActionEnableResponse</a></code>

Methods:

- <code title="post /managed_accounts/{id}/actions/disable">client.managedAccounts.actions.<a href="./src/resources/managed-accounts/actions.ts">disable</a>(id) -> ActionDisableResponse</code>
- <code title="post /managed_accounts/{id}/actions/enable">client.managedAccounts.actions.<a href="./src/resources/managed-accounts/actions.ts">enable</a>(id, { ...params }) -> ActionEnableResponse</code>

# Media

Types:

- <code><a href="./src/resources/media.ts">MediaResource</a></code>
- <code><a href="./src/resources/media.ts">MediaRetrieveResponse</a></code>
- <code><a href="./src/resources/media.ts">MediaUpdateResponse</a></code>
- <code><a href="./src/resources/media.ts">MediaListResponse</a></code>
- <code><a href="./src/resources/media.ts">MediaUploadResponse</a></code>

Methods:

- <code title="get /media">client.media.<a href="./src/resources/media.ts">list</a>({ ...params }) -> MediaListResponse</code>
- <code title="post /media">client.media.<a href="./src/resources/media.ts">upload</a>({ ...params }) -> MediaUploadResponse</code>
- <code title="delete /media/{media_name}">client.media.<a href="./src/resources/media.ts">delete</a>(mediaName) -> void</code>
- <code title="get /media/{media_name}">client.media.<a href="./src/resources/media.ts">retrieve</a>(mediaName) -> MediaRetrieveResponse</code>
- <code title="put /media/{media_name}">client.media.<a href="./src/resources/media.ts">update</a>(mediaName, { ...params }) -> MediaUpdateResponse</code>
- <code title="get /media/{media_name}/download">client.media.<a href="./src/resources/media.ts">download</a>(mediaName) -> Response</code>

# Messages

Types:

- <code><a href="./src/resources/messages/messages.ts">MessagingError0b38e7044b</a></code>
- <code><a href="./src/resources/messages/messages.ts">MessagingInboundMessagePayload</a></code>
- <code><a href="./src/resources/messages/messages.ts">MessagingOutboundMessagePayload</a></code>
- <code><a href="./src/resources/messages/messages.ts">OutboundMessagePayload</a></code>
- <code><a href="./src/resources/messages/messages.ts">RcsAgentMessage</a></code>
- <code><a href="./src/resources/messages/messages.ts">RcsCardContent</a></code>
- <code><a href="./src/resources/messages/messages.ts">RcsContentInfo</a></code>
- <code><a href="./src/resources/messages/messages.ts">RcsSuggestion</a></code>
- <code><a href="./src/resources/messages/messages.ts">RcsToItem</a></code>
- <code><a href="./src/resources/messages/messages.ts">WhatsappContact</a></code>
- <code><a href="./src/resources/messages/messages.ts">WhatsappInteractive</a></code>
- <code><a href="./src/resources/messages/messages.ts">WhatsappLocation</a></code>
- <code><a href="./src/resources/messages/messages.ts">WhatsappMedia</a></code>
- <code><a href="./src/resources/messages/messages.ts">WhatsappMessageContent</a></code>
- <code><a href="./src/resources/messages/messages.ts">WhatsappReaction</a></code>
- <code><a href="./src/resources/messages/messages.ts">MessageRetrieveResponse</a></code>
- <code><a href="./src/resources/messages/messages.ts">MessageCancelScheduledResponse</a></code>
- <code><a href="./src/resources/messages/messages.ts">MessageRetrieveGroupMessagesResponse</a></code>
- <code><a href="./src/resources/messages/messages.ts">MessageSendResponse</a></code>
- <code><a href="./src/resources/messages/messages.ts">MessageSendGroupMmsResponse</a></code>
- <code><a href="./src/resources/messages/messages.ts">MessageSendLongCodeResponse</a></code>
- <code><a href="./src/resources/messages/messages.ts">MessageSendNumberPoolResponse</a></code>
- <code><a href="./src/resources/messages/messages.ts">MessageSendShortCodeResponse</a></code>
- <code><a href="./src/resources/messages/messages.ts">MessageSendWithAlphanumericSenderResponse</a></code>
- <code><a href="./src/resources/messages/messages.ts">MessageWhatsappResponse</a></code>

Methods:

- <code title="post /messages">client.messages.<a href="./src/resources/messages/messages.ts">send</a>({ ...params }) -> MessageSendResponse</code>
- <code title="post /messages/long_code">client.messages.<a href="./src/resources/messages/messages.ts">sendLongCode</a>({ ...params }) -> MessageSendLongCodeResponse</code>
- <code title="post /messages/number_pool">client.messages.<a href="./src/resources/messages/messages.ts">sendNumberPool</a>({ ...params }) -> MessageSendNumberPoolResponse</code>
- <code title="post /messages/short_code">client.messages.<a href="./src/resources/messages/messages.ts">sendShortCode</a>({ ...params }) -> MessageSendShortCodeResponse</code>
- <code title="post /messages/group_mms">client.messages.<a href="./src/resources/messages/messages.ts">sendGroupMms</a>({ ...params }) -> MessageSendGroupMmsResponse</code>
- <code title="delete /messages/{id}">client.messages.<a href="./src/resources/messages/messages.ts">cancelScheduled</a>(id) -> MessageCancelScheduledResponse</code>
- <code title="get /messages/{id}">client.messages.<a href="./src/resources/messages/messages.ts">retrieve</a>(id) -> MessageRetrieveResponse</code>
- <code title="post /messages/alphanumeric_sender_id">client.messages.<a href="./src/resources/messages/messages.ts">sendWithAlphanumericSender</a>({ ...params }) -> MessageSendWithAlphanumericSenderResponse</code>
- <code title="get /messages/group/{message_id}">client.messages.<a href="./src/resources/messages/messages.ts">retrieveGroupMessages</a>(messageID) -> MessageRetrieveGroupMessagesResponse</code>
- <code title="post /messages/whatsapp">client.messages.<a href="./src/resources/messages/messages.ts">whatsapp</a>({ ...params }) -> MessageWhatsappResponse</code>

## Rcs

Types:

- <code><a href="./src/resources/messages/rcs.ts">RcGenerateDeeplinkResponse</a></code>
- <code><a href="./src/resources/messages/rcs.ts">RcSendResponse</a></code>

Methods:

- <code title="get /messages/rcs/deeplinks/{agent_id}">client.messages.rcs.<a href="./src/resources/messages/rcs.ts">generateDeeplink</a>(agentID, { ...params }) -> RcGenerateDeeplinkResponse</code>
- <code title="post /messages/rcs">client.messages.rcs.<a href="./src/resources/messages/rcs.ts">send</a>({ ...params }) -> RcSendResponse</code>

# Messaging

## Rcs

Types:

- <code><a href="./src/resources/messaging/rcs/rcs.ts">RcsCapabilities</a></code>
- <code><a href="./src/resources/messaging/rcs/rcs.ts">RcInviteTestNumberResponse</a></code>
- <code><a href="./src/resources/messaging/rcs/rcs.ts">RcListBulkCapabilitiesResponse</a></code>
- <code><a href="./src/resources/messaging/rcs/rcs.ts">RcRetrieveCapabilitiesResponse</a></code>

Methods:

- <code title="post /messaging/rcs/bulk_capabilities">client.messaging.rcs.<a href="./src/resources/messaging/rcs/rcs.ts">listBulkCapabilities</a>({ ...params }) -> RcListBulkCapabilitiesResponse</code>
- <code title="get /messaging/rcs/capabilities/{agent_id}/{phone_number}">client.messaging.rcs.<a href="./src/resources/messaging/rcs/rcs.ts">retrieveCapabilities</a>(phoneNumber, { ...params }) -> RcRetrieveCapabilitiesResponse</code>
- <code title="put /messaging/rcs/test_number_invite/{id}/{phone_number}">client.messaging.rcs.<a href="./src/resources/messaging/rcs/rcs.ts">inviteTestNumber</a>(phoneNumber, { ...params }) -> RcInviteTestNumberResponse</code>

### Agents

Methods:

- <code title="get /messaging/rcs/agents">client.messaging.rcs.agents.<a href="./src/resources/messaging/rcs/agents.ts">list</a>({ ...params }) -> RcsAgentsDefaultFlatPagination</code>
- <code title="get /messaging/rcs/agents/{id}">client.messaging.rcs.agents.<a href="./src/resources/messaging/rcs/agents.ts">retrieve</a>(id) -> RcsAgentResponse</code>
- <code title="patch /messaging/rcs/agents/{id}">client.messaging.rcs.agents.<a href="./src/resources/messaging/rcs/agents.ts">update</a>(id, { ...params }) -> RcsAgentResponse</code>

# MessagingHostedNumberOrders

Types:

- <code><a href="./src/resources/messaging-hosted-number-orders/messaging-hosted-number-orders.ts">MessagingHostedNumberOrderCreateResponse</a></code>
- <code><a href="./src/resources/messaging-hosted-number-orders/messaging-hosted-number-orders.ts">MessagingHostedNumberOrderRetrieveResponse</a></code>
- <code><a href="./src/resources/messaging-hosted-number-orders/messaging-hosted-number-orders.ts">MessagingHostedNumberOrderDeleteResponse</a></code>
- <code><a href="./src/resources/messaging-hosted-number-orders/messaging-hosted-number-orders.ts">MessagingHostedNumberOrderCheckEligibilityResponse</a></code>
- <code><a href="./src/resources/messaging-hosted-number-orders/messaging-hosted-number-orders.ts">MessagingHostedNumberOrderCreateVerificationCodesResponse</a></code>
- <code><a href="./src/resources/messaging-hosted-number-orders/messaging-hosted-number-orders.ts">MessagingHostedNumberOrderValidateCodesResponse</a></code>

Methods:

- <code title="get /messaging_hosted_number_orders">client.messagingHostedNumberOrders.<a href="./src/resources/messaging-hosted-number-orders/messaging-hosted-number-orders.ts">list</a>({ ...params }) -> MessagingHostedNumberOrdersDefaultFlatPagination</code>
- <code title="post /messaging_hosted_number_orders">client.messagingHostedNumberOrders.<a href="./src/resources/messaging-hosted-number-orders/messaging-hosted-number-orders.ts">create</a>({ ...params }) -> MessagingHostedNumberOrderCreateResponse</code>
- <code title="post /messaging_hosted_number_orders/eligibility_numbers_check">client.messagingHostedNumberOrders.<a href="./src/resources/messaging-hosted-number-orders/messaging-hosted-number-orders.ts">checkEligibility</a>({ ...params }) -> MessagingHostedNumberOrderCheckEligibilityResponse</code>
- <code title="delete /messaging_hosted_number_orders/{id}">client.messagingHostedNumberOrders.<a href="./src/resources/messaging-hosted-number-orders/messaging-hosted-number-orders.ts">delete</a>(id) -> MessagingHostedNumberOrderDeleteResponse</code>
- <code title="get /messaging_hosted_number_orders/{id}">client.messagingHostedNumberOrders.<a href="./src/resources/messaging-hosted-number-orders/messaging-hosted-number-orders.ts">retrieve</a>(id) -> MessagingHostedNumberOrderRetrieveResponse</code>
- <code title="post /messaging_hosted_number_orders/{id}/validation_codes">client.messagingHostedNumberOrders.<a href="./src/resources/messaging-hosted-number-orders/messaging-hosted-number-orders.ts">validateCodes</a>(id, { ...params }) -> MessagingHostedNumberOrderValidateCodesResponse</code>
- <code title="post /messaging_hosted_number_orders/{id}/verification_codes">client.messagingHostedNumberOrders.<a href="./src/resources/messaging-hosted-number-orders/messaging-hosted-number-orders.ts">createVerificationCodes</a>(id, { ...params }) -> MessagingHostedNumberOrderCreateVerificationCodesResponse</code>

## Actions

Types:

- <code><a href="./src/resources/messaging-hosted-number-orders/actions.ts">ActionUploadFileResponse</a></code>

Methods:

- <code title="post /messaging_hosted_number_orders/{id}/actions/file_upload">client.messagingHostedNumberOrders.actions.<a href="./src/resources/messaging-hosted-number-orders/actions.ts">uploadFile</a>(id, { ...params }) -> ActionUploadFileResponse</code>

# MessagingHostedNumbers

Types:

- <code><a href="./src/resources/messaging-hosted-numbers.ts">UpdatePhoneNumberMessagingSettingsRequest</a></code>
- <code><a href="./src/resources/messaging-hosted-numbers.ts">MessagingHostedNumberRetrieveResponse</a></code>
- <code><a href="./src/resources/messaging-hosted-numbers.ts">MessagingHostedNumberUpdateResponse</a></code>
- <code><a href="./src/resources/messaging-hosted-numbers.ts">MessagingHostedNumberDeleteResponse</a></code>

Methods:

- <code title="delete /messaging_hosted_numbers/{id}">client.messagingHostedNumbers.<a href="./src/resources/messaging-hosted-numbers.ts">delete</a>(id) -> MessagingHostedNumberDeleteResponse</code>
- <code title="get /messaging_hosted_numbers">client.messagingHostedNumbers.<a href="./src/resources/messaging-hosted-numbers.ts">list</a>({ ...params }) -> PhoneNumberWithMessagingSettingsDefaultFlatPagination</code>
- <code title="get /messaging_hosted_numbers/{id}">client.messagingHostedNumbers.<a href="./src/resources/messaging-hosted-numbers.ts">retrieve</a>(id) -> MessagingHostedNumberRetrieveResponse</code>
- <code title="patch /messaging_hosted_numbers/{id}">client.messagingHostedNumbers.<a href="./src/resources/messaging-hosted-numbers.ts">update</a>(id, { ...params }) -> MessagingHostedNumberUpdateResponse</code>

# MessagingNumbersBulkUpdates

Types:

- <code><a href="./src/resources/messaging-numbers-bulk-updates.ts">BulkMessagingSettingsUpdatePhoneNumbers</a></code>
- <code><a href="./src/resources/messaging-numbers-bulk-updates.ts">MessagingNumbersBulkUpdateCreateResponse</a></code>
- <code><a href="./src/resources/messaging-numbers-bulk-updates.ts">MessagingNumbersBulkUpdateRetrieveResponse</a></code>

Methods:

- <code title="post /messaging_numbers_bulk_updates">client.messagingNumbersBulkUpdates.<a href="./src/resources/messaging-numbers-bulk-updates.ts">create</a>({ ...params }) -> MessagingNumbersBulkUpdateCreateResponse</code>
- <code title="get /messaging_numbers_bulk_updates/{order_id}">client.messagingNumbersBulkUpdates.<a href="./src/resources/messaging-numbers-bulk-updates.ts">retrieve</a>(orderID) -> MessagingNumbersBulkUpdateRetrieveResponse</code>

# MessagingOptouts

Types:

- <code><a href="./src/resources/messaging-optouts.ts">MessagingOptoutListResponse</a></code>

Methods:

- <code title="get /messaging_optouts">client.messagingOptouts.<a href="./src/resources/messaging-optouts.ts">list</a>({ ...params }) -> MessagingOptoutListResponsesDefaultFlatPagination</code>

# MessagingProfiles

Types:

- <code><a href="./src/resources/messaging-profiles/messaging-profiles.ts">MessagingProfile</a></code>
- <code><a href="./src/resources/messaging-profiles/messaging-profiles.ts">MessagingProfileFeatures</a></code>
- <code><a href="./src/resources/messaging-profiles/messaging-profiles.ts">Mm7Metadata</a></code>
- <code><a href="./src/resources/messaging-profiles/messaging-profiles.ts">NumberPoolSettings</a></code>
- <code><a href="./src/resources/messaging-profiles/messaging-profiles.ts">URLShortenerSettings</a></code>
- <code><a href="./src/resources/messaging-profiles/messaging-profiles.ts">MessagingProfileCreateResponse</a></code>
- <code><a href="./src/resources/messaging-profiles/messaging-profiles.ts">MessagingProfileRetrieveResponse</a></code>
- <code><a href="./src/resources/messaging-profiles/messaging-profiles.ts">MessagingProfileUpdateResponse</a></code>
- <code><a href="./src/resources/messaging-profiles/messaging-profiles.ts">MessagingProfileDeleteResponse</a></code>
- <code><a href="./src/resources/messaging-profiles/messaging-profiles.ts">MessagingProfileRetrieveMetricsResponse</a></code>

Methods:

- <code title="get /messaging_profiles">client.messagingProfiles.<a href="./src/resources/messaging-profiles/messaging-profiles.ts">list</a>({ ...params }) -> MessagingProfilesDefaultFlatPagination</code>
- <code title="post /messaging_profiles">client.messagingProfiles.<a href="./src/resources/messaging-profiles/messaging-profiles.ts">create</a>({ ...params }) -> MessagingProfileCreateResponse</code>
- <code title="delete /messaging_profiles/{id}">client.messagingProfiles.<a href="./src/resources/messaging-profiles/messaging-profiles.ts">delete</a>(messagingProfileID) -> MessagingProfileDeleteResponse</code>
- <code title="get /messaging_profiles/{id}">client.messagingProfiles.<a href="./src/resources/messaging-profiles/messaging-profiles.ts">retrieve</a>(messagingProfileID) -> MessagingProfileRetrieveResponse</code>
- <code title="patch /messaging_profiles/{id}">client.messagingProfiles.<a href="./src/resources/messaging-profiles/messaging-profiles.ts">update</a>(messagingProfileID, { ...params }) -> MessagingProfileUpdateResponse</code>
- <code title="get /messaging_profiles/{id}/phone_numbers">client.messagingProfiles.<a href="./src/resources/messaging-profiles/messaging-profiles.ts">listPhoneNumbers</a>(messagingProfileID, { ...params }) -> PhoneNumberWithMessagingSettingsDefaultFlatPagination</code>
- <code title="get /messaging_profiles/{id}/short_codes">client.messagingProfiles.<a href="./src/resources/messaging-profiles/messaging-profiles.ts">listShortCodes</a>(messagingProfileID, { ...params }) -> ShortCodesDefaultFlatPagination</code>
- <code title="get /messaging_profiles/{id}/alphanumeric_sender_ids">client.messagingProfiles.<a href="./src/resources/messaging-profiles/messaging-profiles.ts">listAlphanumericSenderIDs</a>(id, { ...params }) -> AlphanumericSenderIDsDefaultFlatPagination</code>
- <code title="get /messaging_profiles/{id}/metrics">client.messagingProfiles.<a href="./src/resources/messaging-profiles/messaging-profiles.ts">retrieveMetrics</a>(id, { ...params }) -> MessagingProfileRetrieveMetricsResponse</code>

## AutorespConfigs

Types:

- <code><a href="./src/resources/messaging-profiles/autoresp-configs.ts">AutoRespConfig</a></code>
- <code><a href="./src/resources/messaging-profiles/autoresp-configs.ts">AutoRespConfigCreate</a></code>
- <code><a href="./src/resources/messaging-profiles/autoresp-configs.ts">AutoRespConfigResponse</a></code>
- <code><a href="./src/resources/messaging-profiles/autoresp-configs.ts">AutorespConfigListResponse</a></code>
- <code><a href="./src/resources/messaging-profiles/autoresp-configs.ts">AutorespConfigDeleteResponse</a></code>

Methods:

- <code title="get /messaging_profiles/{profile_id}/autoresp_configs">client.messagingProfiles.autorespConfigs.<a href="./src/resources/messaging-profiles/autoresp-configs.ts">list</a>(profileID, { ...params }) -> AutorespConfigListResponse</code>
- <code title="post /messaging_profiles/{profile_id}/autoresp_configs">client.messagingProfiles.autorespConfigs.<a href="./src/resources/messaging-profiles/autoresp-configs.ts">create</a>(profileID, { ...params }) -> AutoRespConfigResponse</code>
- <code title="delete /messaging_profiles/{profile_id}/autoresp_configs/{autoresp_cfg_id}">client.messagingProfiles.autorespConfigs.<a href="./src/resources/messaging-profiles/autoresp-configs.ts">delete</a>(autorespCfgID, { ...params }) -> string</code>
- <code title="get /messaging_profiles/{profile_id}/autoresp_configs/{autoresp_cfg_id}">client.messagingProfiles.autorespConfigs.<a href="./src/resources/messaging-profiles/autoresp-configs.ts">retrieve</a>(autorespCfgID, { ...params }) -> AutoRespConfigResponse</code>
- <code title="put /messaging_profiles/{profile_id}/autoresp_configs/{autoresp_cfg_id}">client.messagingProfiles.autorespConfigs.<a href="./src/resources/messaging-profiles/autoresp-configs.ts">update</a>(autorespCfgID, { ...params }) -> AutoRespConfigResponse</code>

## Actions

Types:

- <code><a href="./src/resources/messaging-profiles/actions.ts">ActionRegenerateSecretResponse</a></code>

Methods:

- <code title="post /messaging_profiles/{id}/actions/regenerate_secret">client.messagingProfiles.actions.<a href="./src/resources/messaging-profiles/actions.ts">regenerateSecret</a>(id) -> ActionRegenerateSecretResponse</code>

# MessagingTollfree

## Verification

### Requests

Types:

- <code><a href="./src/resources/messaging-tollfree/verification/requests.ts">TfPhoneNumber</a></code>
- <code><a href="./src/resources/messaging-tollfree/verification/requests.ts">TfVerificationRequest</a></code>
- <code><a href="./src/resources/messaging-tollfree/verification/requests.ts">TfVerificationStatus</a></code>
- <code><a href="./src/resources/messaging-tollfree/verification/requests.ts">TollFreeVerificationEntityType</a></code>
- <code><a href="./src/resources/messaging-tollfree/verification/requests.ts">URL</a></code>
- <code><a href="./src/resources/messaging-tollfree/verification/requests.ts">UseCaseCategories</a></code>
- <code><a href="./src/resources/messaging-tollfree/verification/requests.ts">VerificationRequestEgress</a></code>
- <code><a href="./src/resources/messaging-tollfree/verification/requests.ts">VerificationRequestStatus</a></code>
- <code><a href="./src/resources/messaging-tollfree/verification/requests.ts">Volume</a></code>

Methods:

- <code title="get /messaging_tollfree/verification/requests">client.messagingTollfree.verification.requests.<a href="./src/resources/messaging-tollfree/verification/requests.ts">list</a>({ ...params }) -> VerificationRequestStatusesDefaultPaginationForMessagingTollfree</code>
- <code title="post /messaging_tollfree/verification/requests">client.messagingTollfree.verification.requests.<a href="./src/resources/messaging-tollfree/verification/requests.ts">create</a>({ ...params }) -> VerificationRequestEgress</code>
- <code title="delete /messaging_tollfree/verification/requests/{id}">client.messagingTollfree.verification.requests.<a href="./src/resources/messaging-tollfree/verification/requests.ts">delete</a>(id) -> void</code>
- <code title="get /messaging_tollfree/verification/requests/{id}">client.messagingTollfree.verification.requests.<a href="./src/resources/messaging-tollfree/verification/requests.ts">retrieve</a>(id) -> VerificationRequestStatus</code>
- <code title="patch /messaging_tollfree/verification/requests/{id}">client.messagingTollfree.verification.requests.<a href="./src/resources/messaging-tollfree/verification/requests.ts">update</a>(id, { ...params }) -> VerificationRequestEgress</code>

# MessagingURLDomains

Types:

- <code><a href="./src/resources/messaging-url-domains.ts">MessagingURLDomainListResponse</a></code>

Methods:

- <code title="get /messaging_url_domains">client.messagingURLDomains.<a href="./src/resources/messaging-url-domains.ts">list</a>({ ...params }) -> MessagingURLDomainListResponsesDefaultFlatPagination</code>

# MobileNetworkOperators

Types:

- <code><a href="./src/resources/mobile-network-operators.ts">MobileNetworkOperatorListResponse</a></code>

Methods:

- <code title="get /mobile_network_operators">client.mobileNetworkOperators.<a href="./src/resources/mobile-network-operators.ts">list</a>({ ...params }) -> MobileNetworkOperatorListResponsesDefaultFlatPagination</code>

# MobilePushCredentials

Types:

- <code><a href="./src/resources/mobile-push-credentials.ts">PushCredential</a></code>
- <code><a href="./src/resources/mobile-push-credentials.ts">PushCredentialResponse</a></code>

Methods:

- <code title="get /mobile_push_credentials">client.mobilePushCredentials.<a href="./src/resources/mobile-push-credentials.ts">list</a>({ ...params }) -> PushCredentialsDefaultFlatPagination</code>
- <code title="post /mobile_push_credentials">client.mobilePushCredentials.<a href="./src/resources/mobile-push-credentials.ts">create</a>({ ...params }) -> PushCredentialResponse</code>
- <code title="delete /mobile_push_credentials/{push_credential_id}">client.mobilePushCredentials.<a href="./src/resources/mobile-push-credentials.ts">delete</a>(pushCredentialID) -> void</code>
- <code title="get /mobile_push_credentials/{push_credential_id}">client.mobilePushCredentials.<a href="./src/resources/mobile-push-credentials.ts">retrieve</a>(pushCredentialID) -> PushCredentialResponse</code>

# NetworkCoverage

Types:

- <code><a href="./src/resources/network-coverage.ts">AvailableService</a></code>
- <code><a href="./src/resources/network-coverage.ts">NetappsLocation17904fcfbc</a></code>
- <code><a href="./src/resources/network-coverage.ts">NetworkCoverageListResponse</a></code>

Methods:

- <code title="get /network_coverage">client.networkCoverage.<a href="./src/resources/network-coverage.ts">list</a>({ ...params }) -> NetworkCoverageListResponsesDefaultFlatPagination</code>

# Networks

Types:

- <code><a href="./src/resources/networks/networks.ts">InterfaceStatus</a></code>
- <code><a href="./src/resources/networks/networks.ts">Network</a></code>
- <code><a href="./src/resources/networks/networks.ts">NetworkCreate</a></code>
- <code><a href="./src/resources/networks/networks.ts">NetworkCreateResponse</a></code>
- <code><a href="./src/resources/networks/networks.ts">NetworkRetrieveResponse</a></code>
- <code><a href="./src/resources/networks/networks.ts">NetworkUpdateResponse</a></code>
- <code><a href="./src/resources/networks/networks.ts">NetworkDeleteResponse</a></code>
- <code><a href="./src/resources/networks/networks.ts">NetworkListInterfacesResponse</a></code>

Methods:

- <code title="get /networks">client.networks.<a href="./src/resources/networks/networks.ts">list</a>({ ...params }) -> NetworksDefaultFlatPagination</code>
- <code title="post /networks">client.networks.<a href="./src/resources/networks/networks.ts">create</a>({ ...params }) -> NetworkCreateResponse</code>
- <code title="delete /networks/{id}">client.networks.<a href="./src/resources/networks/networks.ts">delete</a>(id) -> NetworkDeleteResponse</code>
- <code title="get /networks/{id}">client.networks.<a href="./src/resources/networks/networks.ts">retrieve</a>(id) -> NetworkRetrieveResponse</code>
- <code title="patch /networks/{id}">client.networks.<a href="./src/resources/networks/networks.ts">update</a>(networkID, { ...params }) -> NetworkUpdateResponse</code>
- <code title="get /networks/{id}/network_interfaces">client.networks.<a href="./src/resources/networks/networks.ts">listInterfaces</a>(id, { ...params }) -> NetworkListInterfacesResponsesDefaultFlatPagination</code>

## DefaultGateway

Types:

- <code><a href="./src/resources/networks/default-gateway.ts">DefaultGateway</a></code>
- <code><a href="./src/resources/networks/default-gateway.ts">DefaultGatewayCreateResponse</a></code>
- <code><a href="./src/resources/networks/default-gateway.ts">DefaultGatewayRetrieveResponse</a></code>
- <code><a href="./src/resources/networks/default-gateway.ts">DefaultGatewayDeleteResponse</a></code>

Methods:

- <code title="delete /networks/{id}/default_gateway">client.networks.defaultGateway.<a href="./src/resources/networks/default-gateway.ts">delete</a>(id) -> DefaultGatewayDeleteResponse</code>
- <code title="get /networks/{id}/default_gateway">client.networks.defaultGateway.<a href="./src/resources/networks/default-gateway.ts">retrieve</a>(id) -> DefaultGatewayRetrieveResponse</code>
- <code title="post /networks/{id}/default_gateway">client.networks.defaultGateway.<a href="./src/resources/networks/default-gateway.ts">create</a>(networkIdentifier, { ...params }) -> DefaultGatewayCreateResponse</code>

# NotificationChannels

Types:

- <code><a href="./src/resources/notification-channels.ts">NotificationChannel</a></code>
- <code><a href="./src/resources/notification-channels.ts">NotificationChannelCreateResponse</a></code>
- <code><a href="./src/resources/notification-channels.ts">NotificationChannelRetrieveResponse</a></code>
- <code><a href="./src/resources/notification-channels.ts">NotificationChannelDeleteResponse</a></code>

Methods:

- <code title="get /notification_channels">client.notificationChannels.<a href="./src/resources/notification-channels.ts">list</a>({ ...params }) -> NotificationChannelsDefaultFlatPagination</code>
- <code title="post /notification_channels">client.notificationChannels.<a href="./src/resources/notification-channels.ts">create</a>({ ...params }) -> NotificationChannelCreateResponse</code>
- <code title="delete /notification_channels/{id}">client.notificationChannels.<a href="./src/resources/notification-channels.ts">delete</a>(id) -> NotificationChannelDeleteResponse</code>
- <code title="get /notification_channels/{id}">client.notificationChannels.<a href="./src/resources/notification-channels.ts">retrieve</a>(id) -> NotificationChannelRetrieveResponse</code>

# NotificationEventConditions

Types:

- <code><a href="./src/resources/notification-event-conditions.ts">NotificationEventConditionListResponse</a></code>

Methods:

- <code title="get /notification_event_conditions">client.notificationEventConditions.<a href="./src/resources/notification-event-conditions.ts">list</a>({ ...params }) -> NotificationEventConditionListResponsesDefaultFlatPagination</code>

# NotificationEvents

Types:

- <code><a href="./src/resources/notification-events.ts">NotificationEventListResponse</a></code>

Methods:

- <code title="get /notification_events">client.notificationEvents.<a href="./src/resources/notification-events.ts">list</a>({ ...params }) -> NotificationEventListResponsesDefaultFlatPagination</code>

# NotificationProfiles

Types:

- <code><a href="./src/resources/notification-profiles.ts">NotificationProfile</a></code>
- <code><a href="./src/resources/notification-profiles.ts">NotificationProfileCreateResponse</a></code>
- <code><a href="./src/resources/notification-profiles.ts">NotificationProfileRetrieveResponse</a></code>
- <code><a href="./src/resources/notification-profiles.ts">NotificationProfileUpdateResponse</a></code>
- <code><a href="./src/resources/notification-profiles.ts">NotificationProfileDeleteResponse</a></code>

Methods:

- <code title="get /notification_profiles">client.notificationProfiles.<a href="./src/resources/notification-profiles.ts">list</a>({ ...params }) -> NotificationProfilesDefaultFlatPagination</code>
- <code title="post /notification_profiles">client.notificationProfiles.<a href="./src/resources/notification-profiles.ts">create</a>({ ...params }) -> NotificationProfileCreateResponse</code>
- <code title="delete /notification_profiles/{id}">client.notificationProfiles.<a href="./src/resources/notification-profiles.ts">delete</a>(id) -> NotificationProfileDeleteResponse</code>
- <code title="get /notification_profiles/{id}">client.notificationProfiles.<a href="./src/resources/notification-profiles.ts">retrieve</a>(id) -> NotificationProfileRetrieveResponse</code>
- <code title="patch /notification_profiles/{id}">client.notificationProfiles.<a href="./src/resources/notification-profiles.ts">update</a>(notificationProfileID, { ...params }) -> NotificationProfileUpdateResponse</code>

# NotificationSettings

Types:

- <code><a href="./src/resources/notification-settings.ts">NotificationSetting</a></code>
- <code><a href="./src/resources/notification-settings.ts">NotificationSettingCreateResponse</a></code>
- <code><a href="./src/resources/notification-settings.ts">NotificationSettingRetrieveResponse</a></code>
- <code><a href="./src/resources/notification-settings.ts">NotificationSettingDeleteResponse</a></code>

Methods:

- <code title="get /notification_settings">client.notificationSettings.<a href="./src/resources/notification-settings.ts">list</a>({ ...params }) -> NotificationSettingsDefaultFlatPagination</code>
- <code title="post /notification_settings">client.notificationSettings.<a href="./src/resources/notification-settings.ts">create</a>({ ...params }) -> NotificationSettingCreateResponse</code>
- <code title="delete /notification_settings/{id}">client.notificationSettings.<a href="./src/resources/notification-settings.ts">delete</a>(id) -> NotificationSettingDeleteResponse</code>
- <code title="get /notification_settings/{id}">client.notificationSettings.<a href="./src/resources/notification-settings.ts">retrieve</a>(id) -> NotificationSettingRetrieveResponse</code>

# NumberBlockOrders

Types:

- <code><a href="./src/resources/number-block-orders.ts">NumberBlockOrder</a></code>
- <code><a href="./src/resources/number-block-orders.ts">NumberBlockOrderCreateResponse</a></code>
- <code><a href="./src/resources/number-block-orders.ts">NumberBlockOrderRetrieveResponse</a></code>

Methods:

- <code title="get /number_block_orders">client.numberBlockOrders.<a href="./src/resources/number-block-orders.ts">list</a>({ ...params }) -> NumberBlockOrdersDefaultFlatPagination</code>
- <code title="post /number_block_orders">client.numberBlockOrders.<a href="./src/resources/number-block-orders.ts">create</a>({ ...params }) -> NumberBlockOrderCreateResponse</code>
- <code title="get /number_block_orders/{number_block_order_id}">client.numberBlockOrders.<a href="./src/resources/number-block-orders.ts">retrieve</a>(numberBlockOrderID) -> NumberBlockOrderRetrieveResponse</code>

# NumberLookup

Types:

- <code><a href="./src/resources/number-lookup.ts">NumberLookupRetrieveResponse</a></code>

Methods:

- <code title="get /number_lookup/{phone_number}">client.numberLookup.<a href="./src/resources/number-lookup.ts">retrieve</a>(phoneNumber, { ...params }) -> NumberLookupRetrieveResponse</code>

# NumberOrderPhoneNumbers

Types:

- <code><a href="./src/resources/number-order-phone-numbers.ts">NumberOrderPhoneNumber</a></code>
- <code><a href="./src/resources/number-order-phone-numbers.ts">UpdateRegulatoryRequirement</a></code>
- <code><a href="./src/resources/number-order-phone-numbers.ts">NumberOrderPhoneNumberRetrieveResponse</a></code>
- <code><a href="./src/resources/number-order-phone-numbers.ts">NumberOrderPhoneNumberListResponse</a></code>
- <code><a href="./src/resources/number-order-phone-numbers.ts">NumberOrderPhoneNumberUpdateRequirementGroupResponse</a></code>
- <code><a href="./src/resources/number-order-phone-numbers.ts">NumberOrderPhoneNumberUpdateRequirementsResponse</a></code>

Methods:

- <code title="get /number_order_phone_numbers">client.numberOrderPhoneNumbers.<a href="./src/resources/number-order-phone-numbers.ts">list</a>({ ...params }) -> NumberOrderPhoneNumberListResponse</code>
- <code title="post /number_order_phone_numbers/{id}/requirement_group">client.numberOrderPhoneNumbers.<a href="./src/resources/number-order-phone-numbers.ts">updateRequirementGroup</a>(id, { ...params }) -> NumberOrderPhoneNumberUpdateRequirementGroupResponse</code>
- <code title="get /number_order_phone_numbers/{number_order_phone_number_id}">client.numberOrderPhoneNumbers.<a href="./src/resources/number-order-phone-numbers.ts">retrieve</a>(numberOrderPhoneNumberID) -> NumberOrderPhoneNumberRetrieveResponse</code>
- <code title="patch /number_order_phone_numbers/{number_order_phone_number_id}">client.numberOrderPhoneNumbers.<a href="./src/resources/number-order-phone-numbers.ts">updateRequirements</a>(numberOrderPhoneNumberID, { ...params }) -> NumberOrderPhoneNumberUpdateRequirementsResponse</code>

# NumberOrders

Types:

- <code><a href="./src/resources/number-orders.ts">NumberOrderWithPhoneNumbers</a></code>
- <code><a href="./src/resources/number-orders.ts">PhoneNumber</a></code>
- <code><a href="./src/resources/number-orders.ts">NumberOrderCreateResponse</a></code>
- <code><a href="./src/resources/number-orders.ts">NumberOrderRetrieveResponse</a></code>
- <code><a href="./src/resources/number-orders.ts">NumberOrderUpdateResponse</a></code>
- <code><a href="./src/resources/number-orders.ts">NumberOrderListResponse</a></code>

Methods:

- <code title="get /number_orders">client.numberOrders.<a href="./src/resources/number-orders.ts">list</a>({ ...params }) -> NumberOrderListResponsesDefaultFlatPagination</code>
- <code title="post /number_orders">client.numberOrders.<a href="./src/resources/number-orders.ts">create</a>({ ...params }) -> NumberOrderCreateResponse</code>
- <code title="get /number_orders/{number_order_id}">client.numberOrders.<a href="./src/resources/number-orders.ts">retrieve</a>(numberOrderID) -> NumberOrderRetrieveResponse</code>
- <code title="patch /number_orders/{number_order_id}">client.numberOrders.<a href="./src/resources/number-orders.ts">update</a>(numberOrderID, { ...params }) -> NumberOrderUpdateResponse</code>

# NumberReservations

Types:

- <code><a href="./src/resources/number-reservations/number-reservations.ts">NumberReservation</a></code>
- <code><a href="./src/resources/number-reservations/number-reservations.ts">ReservedPhoneNumber</a></code>
- <code><a href="./src/resources/number-reservations/number-reservations.ts">NumberReservationCreateResponse</a></code>
- <code><a href="./src/resources/number-reservations/number-reservations.ts">NumberReservationRetrieveResponse</a></code>

Methods:

- <code title="get /number_reservations">client.numberReservations.<a href="./src/resources/number-reservations/number-reservations.ts">list</a>({ ...params }) -> NumberReservationsDefaultFlatPagination</code>
- <code title="post /number_reservations">client.numberReservations.<a href="./src/resources/number-reservations/number-reservations.ts">create</a>({ ...params }) -> NumberReservationCreateResponse</code>
- <code title="get /number_reservations/{number_reservation_id}">client.numberReservations.<a href="./src/resources/number-reservations/number-reservations.ts">retrieve</a>(numberReservationID) -> NumberReservationRetrieveResponse</code>

## Actions

Types:

- <code><a href="./src/resources/number-reservations/actions.ts">ActionExtendResponse</a></code>

Methods:

- <code title="post /number_reservations/{number_reservation_id}/actions/extend">client.numberReservations.actions.<a href="./src/resources/number-reservations/actions.ts">extend</a>(numberReservationID) -> ActionExtendResponse</code>

# NumbersFeatures

Types:

- <code><a href="./src/resources/numbers-features.ts">NumbersFeatureCreateResponse</a></code>

Methods:

- <code title="post /numbers_features">client.numbersFeatures.<a href="./src/resources/numbers-features.ts">create</a>({ ...params }) -> NumbersFeatureCreateResponse</code>

# OperatorConnect

## Actions

Types:

- <code><a href="./src/resources/operator-connect/actions.ts">ActionRefreshResponse</a></code>

Methods:

- <code title="post /operator_connect/actions/refresh">client.operatorConnect.actions.<a href="./src/resources/operator-connect/actions.ts">refresh</a>() -> ActionRefreshResponse</code>

# OtaUpdates

Types:

- <code><a href="./src/resources/ota-updates.ts">OtaUpdateRetrieveResponse</a></code>
- <code><a href="./src/resources/ota-updates.ts">OtaUpdateListResponse</a></code>

Methods:

- <code title="get /ota_updates">client.otaUpdates.<a href="./src/resources/ota-updates.ts">list</a>({ ...params }) -> OtaUpdateListResponsesDefaultFlatPagination</code>
- <code title="get /ota_updates/{id}">client.otaUpdates.<a href="./src/resources/ota-updates.ts">retrieve</a>(id) -> OtaUpdateRetrieveResponse</code>

# OutboundVoiceProfiles

Types:

- <code><a href="./src/resources/outbound-voice-profiles.ts">OutboundCallRecording</a></code>
- <code><a href="./src/resources/outbound-voice-profiles.ts">OutboundVoiceProfile</a></code>
- <code><a href="./src/resources/outbound-voice-profiles.ts">ServicePlan</a></code>
- <code><a href="./src/resources/outbound-voice-profiles.ts">TrafficType</a></code>
- <code><a href="./src/resources/outbound-voice-profiles.ts">UsagePaymentMethod</a></code>
- <code><a href="./src/resources/outbound-voice-profiles.ts">OutboundVoiceProfileCreateResponse</a></code>
- <code><a href="./src/resources/outbound-voice-profiles.ts">OutboundVoiceProfileRetrieveResponse</a></code>
- <code><a href="./src/resources/outbound-voice-profiles.ts">OutboundVoiceProfileUpdateResponse</a></code>
- <code><a href="./src/resources/outbound-voice-profiles.ts">OutboundVoiceProfileDeleteResponse</a></code>

Methods:

- <code title="get /outbound_voice_profiles">client.outboundVoiceProfiles.<a href="./src/resources/outbound-voice-profiles.ts">list</a>({ ...params }) -> OutboundVoiceProfilesDefaultFlatPagination</code>
- <code title="post /outbound_voice_profiles">client.outboundVoiceProfiles.<a href="./src/resources/outbound-voice-profiles.ts">create</a>({ ...params }) -> OutboundVoiceProfileCreateResponse</code>
- <code title="delete /outbound_voice_profiles/{id}">client.outboundVoiceProfiles.<a href="./src/resources/outbound-voice-profiles.ts">delete</a>(id) -> OutboundVoiceProfileDeleteResponse</code>
- <code title="get /outbound_voice_profiles/{id}">client.outboundVoiceProfiles.<a href="./src/resources/outbound-voice-profiles.ts">retrieve</a>(id) -> OutboundVoiceProfileRetrieveResponse</code>
- <code title="patch /outbound_voice_profiles/{id}">client.outboundVoiceProfiles.<a href="./src/resources/outbound-voice-profiles.ts">update</a>(id, { ...params }) -> OutboundVoiceProfileUpdateResponse</code>

# Payment

Types:

- <code><a href="./src/resources/payment/payment.ts">PaymentCreateStoredPaymentTransactionResponse</a></code>

Methods:

- <code title="post /payment/stored_payment_transactions">client.payment.<a href="./src/resources/payment/payment.ts">createStoredPaymentTransaction</a>({ ...params }) -> PaymentCreateStoredPaymentTransactionResponse</code>

## AutoRechargePrefs

Types:

- <code><a href="./src/resources/payment/auto-recharge-prefs.ts">AutoRechargePref</a></code>
- <code><a href="./src/resources/payment/auto-recharge-prefs.ts">AutoRechargePrefUpdateResponse</a></code>
- <code><a href="./src/resources/payment/auto-recharge-prefs.ts">AutoRechargePrefListResponse</a></code>

Methods:

- <code title="get /payment/auto_recharge_prefs">client.payment.autoRechargePrefs.<a href="./src/resources/payment/auto-recharge-prefs.ts">list</a>() -> AutoRechargePrefListResponse</code>
- <code title="patch /payment/auto_recharge_prefs">client.payment.autoRechargePrefs.<a href="./src/resources/payment/auto-recharge-prefs.ts">update</a>({ ...params }) -> AutoRechargePrefUpdateResponse</code>

# PhoneNumberBlocks

## Jobs

Types:

- <code><a href="./src/resources/phone-number-blocks/jobs.ts">Job</a></code>
- <code><a href="./src/resources/phone-number-blocks/jobs.ts">JobError</a></code>
- <code><a href="./src/resources/phone-number-blocks/jobs.ts">JobRetrieveResponse</a></code>
- <code><a href="./src/resources/phone-number-blocks/jobs.ts">JobDeletePhoneNumberBlockResponse</a></code>

Methods:

- <code title="get /phone_number_blocks/jobs">client.phoneNumberBlocks.jobs.<a href="./src/resources/phone-number-blocks/jobs.ts">list</a>({ ...params }) -> JobsDefaultFlatPagination</code>
- <code title="post /phone_number_blocks/jobs/delete_phone_number_block">client.phoneNumberBlocks.jobs.<a href="./src/resources/phone-number-blocks/jobs.ts">deletePhoneNumberBlock</a>({ ...params }) -> JobDeletePhoneNumberBlockResponse</code>
- <code title="get /phone_number_blocks/jobs/{id}">client.phoneNumberBlocks.jobs.<a href="./src/resources/phone-number-blocks/jobs.ts">retrieve</a>(id) -> JobRetrieveResponse</code>

# PhoneNumbers

Types:

- <code><a href="./src/resources/phone-numbers/phone-numbers.ts">NumbersError73c9788e53</a></code>
- <code><a href="./src/resources/phone-numbers/phone-numbers.ts">NumbersPhoneNumberDetailed</a></code>
- <code><a href="./src/resources/phone-numbers/phone-numbers.ts">PhoneNumberDetailed</a></code>
- <code><a href="./src/resources/phone-numbers/phone-numbers.ts">PhoneNumberRetrieveResponse</a></code>
- <code><a href="./src/resources/phone-numbers/phone-numbers.ts">PhoneNumberUpdateResponse</a></code>
- <code><a href="./src/resources/phone-numbers/phone-numbers.ts">PhoneNumberDeleteResponse</a></code>
- <code><a href="./src/resources/phone-numbers/phone-numbers.ts">PhoneNumberSlimListResponse</a></code>

Methods:

- <code title="get /phone_numbers">client.phoneNumbers.<a href="./src/resources/phone-numbers/phone-numbers.ts">list</a>({ ...params }) -> NumbersPhoneNumberDetailedsDefaultFlatPagination</code>
- <code title="get /phone_numbers/slim">client.phoneNumbers.<a href="./src/resources/phone-numbers/phone-numbers.ts">slimList</a>({ ...params }) -> PhoneNumberSlimListResponsesDefaultFlatPagination</code>
- <code title="delete /phone_numbers/{id}">client.phoneNumbers.<a href="./src/resources/phone-numbers/phone-numbers.ts">delete</a>(id) -> PhoneNumberDeleteResponse</code>
- <code title="get /phone_numbers/{id}">client.phoneNumbers.<a href="./src/resources/phone-numbers/phone-numbers.ts">retrieve</a>(id) -> PhoneNumberRetrieveResponse</code>
- <code title="patch /phone_numbers/{id}">client.phoneNumbers.<a href="./src/resources/phone-numbers/phone-numbers.ts">update</a>(phoneNumberID, { ...params }) -> PhoneNumberUpdateResponse</code>

## Actions

Types:

- <code><a href="./src/resources/phone-numbers/actions.ts">EmergencySettings</a></code>
- <code><a href="./src/resources/phone-numbers/actions.ts">NumbersPhoneNumberWithVoiceSettings</a></code>
- <code><a href="./src/resources/phone-numbers/actions.ts">PhoneNumberWithEmbeddedVoiceSettings</a></code>
- <code><a href="./src/resources/phone-numbers/actions.ts">PhoneNumberWithVoiceSettings</a></code>
- <code><a href="./src/resources/phone-numbers/actions.ts">ActionChangeBundleStatusResponse</a></code>
- <code><a href="./src/resources/phone-numbers/actions.ts">ActionEnableEmergencyResponse</a></code>
- <code><a href="./src/resources/phone-numbers/actions.ts">ActionUpdateDisablePidfloMimeResponse</a></code>
- <code><a href="./src/resources/phone-numbers/actions.ts">ActionUpdateEnablePidfloMimeResponse</a></code>
- <code><a href="./src/resources/phone-numbers/actions.ts">ActionVerifyOwnershipResponse</a></code>

Methods:

- <code title="post /phone_numbers/actions/verify_ownership">client.phoneNumbers.actions.<a href="./src/resources/phone-numbers/actions.ts">verifyOwnership</a>({ ...params }) -> ActionVerifyOwnershipResponse</code>
- <code title="patch /phone_numbers/{id}/actions/bundle_status_change">client.phoneNumbers.actions.<a href="./src/resources/phone-numbers/actions.ts">changeBundleStatus</a>(id, { ...params }) -> ActionChangeBundleStatusResponse</code>
- <code title="post /phone_numbers/{id}/actions/enable_emergency">client.phoneNumbers.actions.<a href="./src/resources/phone-numbers/actions.ts">enableEmergency</a>(id, { ...params }) -> ActionEnableEmergencyResponse</code>
- <code title="patch /phone_numbers/{id}/actions/disable_pidflo_mime">client.phoneNumbers.actions.<a href="./src/resources/phone-numbers/actions.ts">updateDisablePidfloMime</a>(id) -> ActionUpdateDisablePidfloMimeResponse</code>
- <code title="patch /phone_numbers/{id}/actions/enable_pidflo_mime">client.phoneNumbers.actions.<a href="./src/resources/phone-numbers/actions.ts">updateEnablePidfloMime</a>(id) -> ActionUpdateEnablePidfloMimeResponse</code>

## CsvDownloads

Types:

- <code><a href="./src/resources/phone-numbers/csv-downloads.ts">CsvDownload</a></code>
- <code><a href="./src/resources/phone-numbers/csv-downloads.ts">CsvDownloadCreateResponse</a></code>
- <code><a href="./src/resources/phone-numbers/csv-downloads.ts">CsvDownloadRetrieveResponse</a></code>

Methods:

- <code title="get /phone_numbers/csv_downloads">client.phoneNumbers.csvDownloads.<a href="./src/resources/phone-numbers/csv-downloads.ts">list</a>({ ...params }) -> CsvDownloadsDefaultFlatPagination</code>
- <code title="post /phone_numbers/csv_downloads">client.phoneNumbers.csvDownloads.<a href="./src/resources/phone-numbers/csv-downloads.ts">create</a>({ ...params }) -> CsvDownloadCreateResponse</code>
- <code title="get /phone_numbers/csv_downloads/{id}">client.phoneNumbers.csvDownloads.<a href="./src/resources/phone-numbers/csv-downloads.ts">retrieve</a>(id) -> CsvDownloadRetrieveResponse</code>

## Jobs

Types:

- <code><a href="./src/resources/phone-numbers/jobs.ts">NumbersPhoneNumbersJob</a></code>
- <code><a href="./src/resources/phone-numbers/jobs.ts">PhoneNumbersJob</a></code>
- <code><a href="./src/resources/phone-numbers/jobs.ts">PhoneNumbersJobPendingOperation</a></code>
- <code><a href="./src/resources/phone-numbers/jobs.ts">PhoneNumbersJobSuccessfulOperation</a></code>
- <code><a href="./src/resources/phone-numbers/jobs.ts">JobRetrieveResponse</a></code>
- <code><a href="./src/resources/phone-numbers/jobs.ts">JobDeleteBatchResponse</a></code>
- <code><a href="./src/resources/phone-numbers/jobs.ts">JobUpdateBatchResponse</a></code>
- <code><a href="./src/resources/phone-numbers/jobs.ts">JobUpdateEmergencySettingsBatchResponse</a></code>

Methods:

- <code title="get /phone_numbers/jobs">client.phoneNumbers.jobs.<a href="./src/resources/phone-numbers/jobs.ts">list</a>({ ...params }) -> NumbersPhoneNumbersJobsDefaultFlatPagination</code>
- <code title="post /phone_numbers/jobs/delete_phone_numbers">client.phoneNumbers.jobs.<a href="./src/resources/phone-numbers/jobs.ts">deleteBatch</a>({ ...params }) -> JobDeleteBatchResponse</code>
- <code title="post /phone_numbers/jobs/update_emergency_settings">client.phoneNumbers.jobs.<a href="./src/resources/phone-numbers/jobs.ts">updateEmergencySettingsBatch</a>({ ...params }) -> JobUpdateEmergencySettingsBatchResponse</code>
- <code title="post /phone_numbers/jobs/update_phone_numbers">client.phoneNumbers.jobs.<a href="./src/resources/phone-numbers/jobs.ts">updateBatch</a>({ ...params }) -> JobUpdateBatchResponse</code>
- <code title="get /phone_numbers/jobs/{id}">client.phoneNumbers.jobs.<a href="./src/resources/phone-numbers/jobs.ts">retrieve</a>(id) -> JobRetrieveResponse</code>

## Messaging

Types:

- <code><a href="./src/resources/phone-numbers/messaging.ts">MessagingRetrieveResponse</a></code>
- <code><a href="./src/resources/phone-numbers/messaging.ts">MessagingUpdateResponse</a></code>

Methods:

- <code title="get /phone_numbers/messaging">client.phoneNumbers.messaging.<a href="./src/resources/phone-numbers/messaging.ts">list</a>({ ...params }) -> PhoneNumberWithMessagingSettingsDefaultFlatPagination</code>
- <code title="get /phone_numbers/{id}/messaging">client.phoneNumbers.messaging.<a href="./src/resources/phone-numbers/messaging.ts">retrieve</a>(id) -> MessagingRetrieveResponse</code>
- <code title="patch /phone_numbers/{id}/messaging">client.phoneNumbers.messaging.<a href="./src/resources/phone-numbers/messaging.ts">update</a>(id, { ...params }) -> MessagingUpdateResponse</code>

## Voice

Types:

- <code><a href="./src/resources/phone-numbers/voice.ts">CallForwarding</a></code>
- <code><a href="./src/resources/phone-numbers/voice.ts">CallRecording</a></code>
- <code><a href="./src/resources/phone-numbers/voice.ts">CnamListing</a></code>
- <code><a href="./src/resources/phone-numbers/voice.ts">MediaFeatures</a></code>
- <code><a href="./src/resources/phone-numbers/voice.ts">NumbersCnamListing</a></code>
- <code><a href="./src/resources/phone-numbers/voice.ts">NumbersUpdatePhoneNumberVoiceSettingsRequest</a></code>
- <code><a href="./src/resources/phone-numbers/voice.ts">UpdateVoiceSettings</a></code>
- <code><a href="./src/resources/phone-numbers/voice.ts">VoiceRetrieveResponse</a></code>
- <code><a href="./src/resources/phone-numbers/voice.ts">VoiceUpdateResponse</a></code>

Methods:

- <code title="get /phone_numbers/voice">client.phoneNumbers.voice.<a href="./src/resources/phone-numbers/voice.ts">list</a>({ ...params }) -> NumbersPhoneNumberWithVoiceSettingsDefaultFlatPagination</code>
- <code title="get /phone_numbers/{id}/voice">client.phoneNumbers.voice.<a href="./src/resources/phone-numbers/voice.ts">retrieve</a>(id) -> VoiceRetrieveResponse</code>
- <code title="patch /phone_numbers/{id}/voice">client.phoneNumbers.voice.<a href="./src/resources/phone-numbers/voice.ts">update</a>(id, { ...params }) -> VoiceUpdateResponse</code>

## Voicemail

Types:

- <code><a href="./src/resources/phone-numbers/voicemail.ts">VoicemailPrefResponse</a></code>
- <code><a href="./src/resources/phone-numbers/voicemail.ts">VoicemailRequest</a></code>
- <code><a href="./src/resources/phone-numbers/voicemail.ts">VoicemailCreateResponse</a></code>
- <code><a href="./src/resources/phone-numbers/voicemail.ts">VoicemailRetrieveResponse</a></code>
- <code><a href="./src/resources/phone-numbers/voicemail.ts">VoicemailUpdateResponse</a></code>

Methods:

- <code title="get /phone_numbers/{phone_number_id}/voicemail">client.phoneNumbers.voicemail.<a href="./src/resources/phone-numbers/voicemail.ts">retrieve</a>(phoneNumberID) -> VoicemailRetrieveResponse</code>
- <code title="patch /phone_numbers/{phone_number_id}/voicemail">client.phoneNumbers.voicemail.<a href="./src/resources/phone-numbers/voicemail.ts">update</a>(phoneNumberID, { ...params }) -> VoicemailUpdateResponse</code>
- <code title="post /phone_numbers/{phone_number_id}/voicemail">client.phoneNumbers.voicemail.<a href="./src/resources/phone-numbers/voicemail.ts">create</a>(phoneNumberID, { ...params }) -> VoicemailCreateResponse</code>

# PhoneNumbersRegulatoryRequirements

Types:

- <code><a href="./src/resources/phone-numbers-regulatory-requirements.ts">PhoneNumbersRegulatoryRequirementRetrieveResponse</a></code>

Methods:

- <code title="get /phone_numbers_regulatory_requirements">client.phoneNumbersRegulatoryRequirements.<a href="./src/resources/phone-numbers-regulatory-requirements.ts">retrieve</a>({ ...params }) -> PhoneNumbersRegulatoryRequirementRetrieveResponse</code>

# PortabilityChecks

Types:

- <code><a href="./src/resources/portability-checks.ts">PortabilityCheckRunResponse</a></code>

Methods:

- <code title="post /portability_checks">client.portabilityChecks.<a href="./src/resources/portability-checks.ts">run</a>({ ...params }) -> PortabilityCheckRunResponse</code>

# Porting

Types:

- <code><a href="./src/resources/porting/porting.ts">PortingListUkCarriersResponse</a></code>

Methods:

- <code title="get /porting/uk_carriers">client.porting.<a href="./src/resources/porting/porting.ts">listUkCarriers</a>() -> PortingListUkCarriersResponse</code>

## Events

Types:

- <code><a href="./src/resources/porting/events.ts">PortingEvent</a></code>
- <code><a href="./src/resources/porting/events.ts">PortingEventDeletedPayload</a></code>
- <code><a href="./src/resources/porting/events.ts">PortingEventMessagingChangedPayload</a></code>
- <code><a href="./src/resources/porting/events.ts">PortingEventNewCommentEvent</a></code>
- <code><a href="./src/resources/porting/events.ts">PortingEventSplitEvent</a></code>
- <code><a href="./src/resources/porting/events.ts">PortingEventStatusChangedEvent</a></code>
- <code><a href="./src/resources/porting/events.ts">PortingEventWithoutWebhook</a></code>
- <code><a href="./src/resources/porting/events.ts">EventRetrieveResponse</a></code>

Methods:

- <code title="get /porting/events">client.porting.events.<a href="./src/resources/porting/events.ts">list</a>({ ...params }) -> PortingEventsDefaultFlatPagination</code>
- <code title="get /porting/events/{id}">client.porting.events.<a href="./src/resources/porting/events.ts">retrieve</a>(id) -> EventRetrieveResponse</code>
- <code title="post /porting/events/{id}/republish">client.porting.events.<a href="./src/resources/porting/events.ts">republish</a>(id) -> void</code>

## Reports

Types:

- <code><a href="./src/resources/porting/reports.ts">ExportPortingOrdersCsvReport</a></code>
- <code><a href="./src/resources/porting/reports.ts">PortingReport</a></code>
- <code><a href="./src/resources/porting/reports.ts">ReportCreateResponse</a></code>
- <code><a href="./src/resources/porting/reports.ts">ReportRetrieveResponse</a></code>

Methods:

- <code title="get /porting/reports">client.porting.reports.<a href="./src/resources/porting/reports.ts">list</a>({ ...params }) -> PortingReportsDefaultFlatPagination</code>
- <code title="post /porting/reports">client.porting.reports.<a href="./src/resources/porting/reports.ts">create</a>({ ...params }) -> ReportCreateResponse</code>
- <code title="get /porting/reports/{id}">client.porting.reports.<a href="./src/resources/porting/reports.ts">retrieve</a>(id) -> ReportRetrieveResponse</code>

## LoaConfigurations

Types:

- <code><a href="./src/resources/porting/loa-configurations.ts">PortingLoaConfiguration</a></code>
- <code><a href="./src/resources/porting/loa-configurations.ts">LoaConfigurationCreateResponse</a></code>
- <code><a href="./src/resources/porting/loa-configurations.ts">LoaConfigurationRetrieveResponse</a></code>
- <code><a href="./src/resources/porting/loa-configurations.ts">LoaConfigurationUpdateResponse</a></code>

Methods:

- <code title="post /porting/loa_configurations/preview">client.porting.loaConfigurations.<a href="./src/resources/porting/loa-configurations.ts">preview0</a>({ ...params }) -> Response</code>
- <code title="get /porting/loa_configurations/{id}/preview">client.porting.loaConfigurations.<a href="./src/resources/porting/loa-configurations.ts">preview1</a>(id) -> Response</code>
- <code title="get /porting/loa_configurations">client.porting.loaConfigurations.<a href="./src/resources/porting/loa-configurations.ts">list</a>({ ...params }) -> PortingLoaConfigurationsDefaultFlatPagination</code>
- <code title="post /porting/loa_configurations">client.porting.loaConfigurations.<a href="./src/resources/porting/loa-configurations.ts">create</a>({ ...params }) -> LoaConfigurationCreateResponse</code>
- <code title="delete /porting/loa_configurations/{id}">client.porting.loaConfigurations.<a href="./src/resources/porting/loa-configurations.ts">delete</a>(id) -> void</code>
- <code title="get /porting/loa_configurations/{id}">client.porting.loaConfigurations.<a href="./src/resources/porting/loa-configurations.ts">retrieve</a>(id) -> LoaConfigurationRetrieveResponse</code>
- <code title="patch /porting/loa_configurations/{id}">client.porting.loaConfigurations.<a href="./src/resources/porting/loa-configurations.ts">update</a>(id, { ...params }) -> LoaConfigurationUpdateResponse</code>
- <code title="post /porting/loa_configurations/preview">client.porting.loaConfigurations.<a href="./src/resources/porting/loa-configurations.ts">preview</a>({ ...params }) -> Response</code>

# PortingOrders

Types:

- <code><a href="./src/resources/porting-orders/porting-orders.ts">PortingOrder</a></code>
- <code><a href="./src/resources/porting-orders/porting-orders.ts">PortingOrderActivationSettings</a></code>
- <code><a href="./src/resources/porting-orders/porting-orders.ts">PortingOrderDocuments</a></code>
- <code><a href="./src/resources/porting-orders/porting-orders.ts">PortingOrderEndUser</a></code>
- <code><a href="./src/resources/porting-orders/porting-orders.ts">PortingOrderEndUserAdmin</a></code>
- <code><a href="./src/resources/porting-orders/porting-orders.ts">PortingOrderEndUserLocation</a></code>
- <code><a href="./src/resources/porting-orders/porting-orders.ts">PortingOrderMessaging</a></code>
- <code><a href="./src/resources/porting-orders/porting-orders.ts">PortingOrderMisc</a></code>
- <code><a href="./src/resources/porting-orders/porting-orders.ts">PortingOrderPhoneNumberConfiguration</a></code>
- <code><a href="./src/resources/porting-orders/porting-orders.ts">PortingOrderRequirement</a></code>
- <code><a href="./src/resources/porting-orders/porting-orders.ts">PortingOrderType</a></code>
- <code><a href="./src/resources/porting-orders/porting-orders.ts">PortingOrderUserFeedback</a></code>
- <code><a href="./src/resources/porting-orders/porting-orders.ts">PortingOrdersActivationJob</a></code>
- <code><a href="./src/resources/porting-orders/porting-orders.ts">PortingOrderCreateResponse</a></code>
- <code><a href="./src/resources/porting-orders/porting-orders.ts">PortingOrderRetrieveResponse</a></code>
- <code><a href="./src/resources/porting-orders/porting-orders.ts">PortingOrderUpdateResponse</a></code>
- <code><a href="./src/resources/porting-orders/porting-orders.ts">PortingOrderRetrieveAllowedFocWindowsResponse</a></code>
- <code><a href="./src/resources/porting-orders/porting-orders.ts">PortingOrderRetrieveExceptionTypesResponse</a></code>
- <code><a href="./src/resources/porting-orders/porting-orders.ts">PortingOrderRetrieveRequirementsResponse</a></code>
- <code><a href="./src/resources/porting-orders/porting-orders.ts">PortingOrderRetrieveSubRequestResponse</a></code>

Methods:

- <code title="get /porting_orders">client.portingOrders.<a href="./src/resources/porting-orders/porting-orders.ts">list</a>({ ...params }) -> PortingOrdersDefaultFlatPagination</code>
- <code title="post /porting_orders">client.portingOrders.<a href="./src/resources/porting-orders/porting-orders.ts">create</a>({ ...params }) -> PortingOrderCreateResponse</code>
- <code title="get /porting_orders/exception_types">client.portingOrders.<a href="./src/resources/porting-orders/porting-orders.ts">retrieveExceptionTypes</a>() -> PortingOrderRetrieveExceptionTypesResponse</code>
- <code title="delete /porting_orders/{id}">client.portingOrders.<a href="./src/resources/porting-orders/porting-orders.ts">delete</a>(id) -> void</code>
- <code title="get /porting_orders/{id}">client.portingOrders.<a href="./src/resources/porting-orders/porting-orders.ts">retrieve</a>(id, { ...params }) -> PortingOrderRetrieveResponse</code>
- <code title="patch /porting_orders/{id}">client.portingOrders.<a href="./src/resources/porting-orders/porting-orders.ts">update</a>(id, { ...params }) -> PortingOrderUpdateResponse</code>
- <code title="get /porting_orders/{id}/allowed_foc_windows">client.portingOrders.<a href="./src/resources/porting-orders/porting-orders.ts">retrieveAllowedFocWindows</a>(id) -> PortingOrderRetrieveAllowedFocWindowsResponse</code>
- <code title="get /porting_orders/{id}/loa_template">client.portingOrders.<a href="./src/resources/porting-orders/porting-orders.ts">retrieveLoaTemplate</a>(id, { ...params }) -> Response</code>
- <code title="get /porting_orders/{id}/requirements">client.portingOrders.<a href="./src/resources/porting-orders/porting-orders.ts">retrieveRequirements</a>(id, { ...params }) -> PortingOrderRetrieveRequirementsResponse</code>
- <code title="get /porting_orders/{id}/sub_request">client.portingOrders.<a href="./src/resources/porting-orders/porting-orders.ts">retrieveSubRequest</a>(id) -> PortingOrderRetrieveSubRequestResponse</code>

## PhoneNumberConfigurations

Types:

- <code><a href="./src/resources/porting-orders/phone-number-configurations.ts">PortingPhoneNumberConfiguration</a></code>
- <code><a href="./src/resources/porting-orders/phone-number-configurations.ts">PhoneNumberConfigurationCreateResponse</a></code>

Methods:

- <code title="get /porting_orders/phone_number_configurations">client.portingOrders.phoneNumberConfigurations.<a href="./src/resources/porting-orders/phone-number-configurations.ts">list</a>({ ...params }) -> PortingPhoneNumberConfigurationsDefaultFlatPagination</code>
- <code title="post /porting_orders/phone_number_configurations">client.portingOrders.phoneNumberConfigurations.<a href="./src/resources/porting-orders/phone-number-configurations.ts">create</a>({ ...params }) -> PhoneNumberConfigurationCreateResponse</code>

## Actions

Types:

- <code><a href="./src/resources/porting-orders/actions.ts">ActionActivateResponse</a></code>
- <code><a href="./src/resources/porting-orders/actions.ts">ActionCancelResponse</a></code>
- <code><a href="./src/resources/porting-orders/actions.ts">ActionConfirmResponse</a></code>
- <code><a href="./src/resources/porting-orders/actions.ts">ActionShareResponse</a></code>

Methods:

- <code title="post /porting_orders/{id}/actions/activate">client.portingOrders.actions.<a href="./src/resources/porting-orders/actions.ts">activate</a>(id) -> ActionActivateResponse</code>
- <code title="post /porting_orders/{id}/actions/cancel">client.portingOrders.actions.<a href="./src/resources/porting-orders/actions.ts">cancel</a>(id) -> ActionCancelResponse</code>
- <code title="post /porting_orders/{id}/actions/confirm">client.portingOrders.actions.<a href="./src/resources/porting-orders/actions.ts">confirm</a>(id) -> ActionConfirmResponse</code>
- <code title="post /porting_orders/{id}/actions/share">client.portingOrders.actions.<a href="./src/resources/porting-orders/actions.ts">share</a>(id, { ...params }) -> ActionShareResponse</code>

## ActivationJobs

Types:

- <code><a href="./src/resources/porting-orders/activation-jobs.ts">ActivationJobRetrieveResponse</a></code>
- <code><a href="./src/resources/porting-orders/activation-jobs.ts">ActivationJobUpdateResponse</a></code>

Methods:

- <code title="get /porting_orders/{id}/activation_jobs">client.portingOrders.activationJobs.<a href="./src/resources/porting-orders/activation-jobs.ts">list</a>(id, { ...params }) -> PortingOrdersActivationJobsDefaultFlatPagination</code>
- <code title="get /porting_orders/{id}/activation_jobs/{activationJobId}">client.portingOrders.activationJobs.<a href="./src/resources/porting-orders/activation-jobs.ts">retrieve</a>(activationJobID, { ...params }) -> ActivationJobRetrieveResponse</code>
- <code title="patch /porting_orders/{id}/activation_jobs/{activationJobId}">client.portingOrders.activationJobs.<a href="./src/resources/porting-orders/activation-jobs.ts">update</a>(activationJobID, { ...params }) -> ActivationJobUpdateResponse</code>

## AdditionalDocuments

Types:

- <code><a href="./src/resources/porting-orders/additional-documents.ts">PortingAdditionalDocument</a></code>
- <code><a href="./src/resources/porting-orders/additional-documents.ts">AdditionalDocumentCreateResponse</a></code>

Methods:

- <code title="get /porting_orders/{id}/additional_documents">client.portingOrders.additionalDocuments.<a href="./src/resources/porting-orders/additional-documents.ts">list</a>(id, { ...params }) -> PortingAdditionalDocumentsDefaultFlatPagination</code>
- <code title="post /porting_orders/{id}/additional_documents">client.portingOrders.additionalDocuments.<a href="./src/resources/porting-orders/additional-documents.ts">create</a>(id, { ...params }) -> AdditionalDocumentCreateResponse</code>
- <code title="delete /porting_orders/{id}/additional_documents/{additional_document_id}">client.portingOrders.additionalDocuments.<a href="./src/resources/porting-orders/additional-documents.ts">delete</a>(additionalDocumentID, { ...params }) -> void</code>

## Comments

Types:

- <code><a href="./src/resources/porting-orders/comments.ts">PortingOrdersComment</a></code>
- <code><a href="./src/resources/porting-orders/comments.ts">CommentCreateResponse</a></code>

Methods:

- <code title="get /porting_orders/{id}/comments">client.portingOrders.comments.<a href="./src/resources/porting-orders/comments.ts">list</a>(id, { ...params }) -> PortingOrdersCommentsDefaultFlatPagination</code>
- <code title="post /porting_orders/{id}/comments">client.portingOrders.comments.<a href="./src/resources/porting-orders/comments.ts">create</a>(id, { ...params }) -> CommentCreateResponse</code>

## VerificationCodes

Types:

- <code><a href="./src/resources/porting-orders/verification-codes.ts">PortingVerificationCode</a></code>
- <code><a href="./src/resources/porting-orders/verification-codes.ts">VerificationCodeVerifyResponse</a></code>

Methods:

- <code title="get /porting_orders/{id}/verification_codes">client.portingOrders.verificationCodes.<a href="./src/resources/porting-orders/verification-codes.ts">list</a>(id, { ...params }) -> PortingVerificationCodesDefaultFlatPagination</code>
- <code title="post /porting_orders/{id}/verification_codes/send">client.portingOrders.verificationCodes.<a href="./src/resources/porting-orders/verification-codes.ts">send</a>(id, { ...params }) -> void</code>
- <code title="post /porting_orders/{id}/verification_codes/verify">client.portingOrders.verificationCodes.<a href="./src/resources/porting-orders/verification-codes.ts">verify</a>(id, { ...params }) -> VerificationCodeVerifyResponse</code>

## ActionRequirements

Types:

- <code><a href="./src/resources/porting-orders/action-requirements.ts">PortingActionRequirement</a></code>
- <code><a href="./src/resources/porting-orders/action-requirements.ts">ActionRequirementInitiateResponse</a></code>

Methods:

- <code title="get /porting_orders/{porting_order_id}/action_requirements">client.portingOrders.actionRequirements.<a href="./src/resources/porting-orders/action-requirements.ts">list</a>(portingOrderID, { ...params }) -> PortingActionRequirementsDefaultFlatPagination</code>
- <code title="post /porting_orders/{porting_order_id}/action_requirements/{id}/initiate">client.portingOrders.actionRequirements.<a href="./src/resources/porting-orders/action-requirements.ts">initiate</a>(id, { ...params }) -> ActionRequirementInitiateResponse</code>

## AssociatedPhoneNumbers

Types:

- <code><a href="./src/resources/porting-orders/associated-phone-numbers.ts">PortingAssociatedPhoneNumber</a></code>
- <code><a href="./src/resources/porting-orders/associated-phone-numbers.ts">AssociatedPhoneNumberCreateResponse</a></code>
- <code><a href="./src/resources/porting-orders/associated-phone-numbers.ts">AssociatedPhoneNumberDeleteResponse</a></code>

Methods:

- <code title="get /porting_orders/{porting_order_id}/associated_phone_numbers">client.portingOrders.associatedPhoneNumbers.<a href="./src/resources/porting-orders/associated-phone-numbers.ts">list</a>(portingOrderID, { ...params }) -> PortingAssociatedPhoneNumbersDefaultFlatPagination</code>
- <code title="post /porting_orders/{porting_order_id}/associated_phone_numbers">client.portingOrders.associatedPhoneNumbers.<a href="./src/resources/porting-orders/associated-phone-numbers.ts">create</a>(portingOrderID, { ...params }) -> AssociatedPhoneNumberCreateResponse</code>
- <code title="delete /porting_orders/{porting_order_id}/associated_phone_numbers/{id}">client.portingOrders.associatedPhoneNumbers.<a href="./src/resources/porting-orders/associated-phone-numbers.ts">delete</a>(id, { ...params }) -> AssociatedPhoneNumberDeleteResponse</code>

## PhoneNumberBlocks

Types:

- <code><a href="./src/resources/porting-orders/phone-number-blocks.ts">PortingPhoneNumberBlock</a></code>
- <code><a href="./src/resources/porting-orders/phone-number-blocks.ts">PhoneNumberBlockCreateResponse</a></code>
- <code><a href="./src/resources/porting-orders/phone-number-blocks.ts">PhoneNumberBlockDeleteResponse</a></code>

Methods:

- <code title="get /porting_orders/{porting_order_id}/phone_number_blocks">client.portingOrders.phoneNumberBlocks.<a href="./src/resources/porting-orders/phone-number-blocks.ts">list</a>(portingOrderID, { ...params }) -> PortingPhoneNumberBlocksDefaultFlatPagination</code>
- <code title="post /porting_orders/{porting_order_id}/phone_number_blocks">client.portingOrders.phoneNumberBlocks.<a href="./src/resources/porting-orders/phone-number-blocks.ts">create</a>(portingOrderID, { ...params }) -> PhoneNumberBlockCreateResponse</code>
- <code title="delete /porting_orders/{porting_order_id}/phone_number_blocks/{id}">client.portingOrders.phoneNumberBlocks.<a href="./src/resources/porting-orders/phone-number-blocks.ts">delete</a>(id, { ...params }) -> PhoneNumberBlockDeleteResponse</code>

## PhoneNumberExtensions

Types:

- <code><a href="./src/resources/porting-orders/phone-number-extensions.ts">PortingPhoneNumberExtension</a></code>
- <code><a href="./src/resources/porting-orders/phone-number-extensions.ts">PhoneNumberExtensionCreateResponse</a></code>
- <code><a href="./src/resources/porting-orders/phone-number-extensions.ts">PhoneNumberExtensionDeleteResponse</a></code>

Methods:

- <code title="get /porting_orders/{porting_order_id}/phone_number_extensions">client.portingOrders.phoneNumberExtensions.<a href="./src/resources/porting-orders/phone-number-extensions.ts">list</a>(portingOrderID, { ...params }) -> PortingPhoneNumberExtensionsDefaultFlatPagination</code>
- <code title="post /porting_orders/{porting_order_id}/phone_number_extensions">client.portingOrders.phoneNumberExtensions.<a href="./src/resources/porting-orders/phone-number-extensions.ts">create</a>(portingOrderID, { ...params }) -> PhoneNumberExtensionCreateResponse</code>
- <code title="delete /porting_orders/{porting_order_id}/phone_number_extensions/{id}">client.portingOrders.phoneNumberExtensions.<a href="./src/resources/porting-orders/phone-number-extensions.ts">delete</a>(id, { ...params }) -> PhoneNumberExtensionDeleteResponse</code>

# PortingPhoneNumbers

Types:

- <code><a href="./src/resources/porting-phone-numbers.ts">PortingOrderActivationStatus</a></code>
- <code><a href="./src/resources/porting-phone-numbers.ts">PortingPhoneNumber</a></code>

Methods:

- <code title="get /porting_phone_numbers">client.portingPhoneNumbers.<a href="./src/resources/porting-phone-numbers.ts">list</a>({ ...params }) -> PortingPhoneNumbersDefaultFlatPagination</code>

# Portouts

Types:

- <code><a href="./src/resources/portouts/portouts.ts">PortoutDetails</a></code>
- <code><a href="./src/resources/portouts/portouts.ts">PortoutRetrieveResponse</a></code>
- <code><a href="./src/resources/portouts/portouts.ts">PortoutListRejectionCodesResponse</a></code>
- <code><a href="./src/resources/portouts/portouts.ts">PortoutUpdateStatusResponse</a></code>

Methods:

- <code title="get /portouts">client.portouts.<a href="./src/resources/portouts/portouts.ts">list</a>({ ...params }) -> PortoutDetailsDefaultFlatPagination</code>
- <code title="get /portouts/rejections/{portout_id}">client.portouts.<a href="./src/resources/portouts/portouts.ts">listRejectionCodes</a>(portoutID, { ...params }) -> PortoutListRejectionCodesResponse</code>
- <code title="get /portouts/{id}">client.portouts.<a href="./src/resources/portouts/portouts.ts">retrieve</a>(id) -> PortoutRetrieveResponse</code>
- <code title="patch /portouts/{id}/{status}">client.portouts.<a href="./src/resources/portouts/portouts.ts">updateStatus</a>(status, { ...params }) -> PortoutUpdateStatusResponse</code>

## Events

Types:

- <code><a href="./src/resources/portouts/events.ts">PortoutEvent</a></code>
- <code><a href="./src/resources/portouts/events.ts">WebhookPortoutFocDateChanged</a></code>
- <code><a href="./src/resources/portouts/events.ts">WebhookPortoutNewComment</a></code>
- <code><a href="./src/resources/portouts/events.ts">WebhookPortoutStatusChanged</a></code>
- <code><a href="./src/resources/portouts/events.ts">EventRetrieveResponse</a></code>

Methods:

- <code title="get /portouts/events">client.portouts.events.<a href="./src/resources/portouts/events.ts">list</a>({ ...params }) -> PortoutEventsDefaultFlatPagination</code>
- <code title="get /portouts/events/{id}">client.portouts.events.<a href="./src/resources/portouts/events.ts">retrieve</a>(id) -> EventRetrieveResponse</code>
- <code title="post /portouts/events/{id}/republish">client.portouts.events.<a href="./src/resources/portouts/events.ts">republish</a>(id) -> void</code>

## Reports

Types:

- <code><a href="./src/resources/portouts/reports.ts">ExportPortoutsCsvReport</a></code>
- <code><a href="./src/resources/portouts/reports.ts">PortoutReport</a></code>
- <code><a href="./src/resources/portouts/reports.ts">ReportCreateResponse</a></code>
- <code><a href="./src/resources/portouts/reports.ts">ReportRetrieveResponse</a></code>

Methods:

- <code title="get /portouts/reports">client.portouts.reports.<a href="./src/resources/portouts/reports.ts">list</a>({ ...params }) -> PortoutReportsDefaultFlatPagination</code>
- <code title="post /portouts/reports">client.portouts.reports.<a href="./src/resources/portouts/reports.ts">create</a>({ ...params }) -> ReportCreateResponse</code>
- <code title="get /portouts/reports/{id}">client.portouts.reports.<a href="./src/resources/portouts/reports.ts">retrieve</a>(id) -> ReportRetrieveResponse</code>

## Comments

Types:

- <code><a href="./src/resources/portouts/comments.ts">PortoutComment</a></code>
- <code><a href="./src/resources/portouts/comments.ts">CommentCreateResponse</a></code>
- <code><a href="./src/resources/portouts/comments.ts">CommentListResponse</a></code>

Methods:

- <code title="get /portouts/{id}/comments">client.portouts.comments.<a href="./src/resources/portouts/comments.ts">list</a>(id) -> CommentListResponse</code>
- <code title="post /portouts/{id}/comments">client.portouts.comments.<a href="./src/resources/portouts/comments.ts">create</a>(id, { ...params }) -> CommentCreateResponse</code>

## SupportingDocuments

Types:

- <code><a href="./src/resources/portouts/supporting-documents.ts">PortOutSupportingDocument</a></code>
- <code><a href="./src/resources/portouts/supporting-documents.ts">SupportingDocumentCreateResponse</a></code>
- <code><a href="./src/resources/portouts/supporting-documents.ts">SupportingDocumentListResponse</a></code>

Methods:

- <code title="get /portouts/{id}/supporting_documents">client.portouts.supportingDocuments.<a href="./src/resources/portouts/supporting-documents.ts">list</a>(id) -> SupportingDocumentListResponse</code>
- <code title="post /portouts/{id}/supporting_documents">client.portouts.supportingDocuments.<a href="./src/resources/portouts/supporting-documents.ts">create</a>(id, { ...params }) -> SupportingDocumentCreateResponse</code>

# PrivateWirelessGateways

Types:

- <code><a href="./src/resources/private-wireless-gateways.ts">PrivateWirelessGateway</a></code>
- <code><a href="./src/resources/private-wireless-gateways.ts">PrivateWirelessGatewayStatus</a></code>
- <code><a href="./src/resources/private-wireless-gateways.ts">PwgAssignedResourcesSummary</a></code>
- <code><a href="./src/resources/private-wireless-gateways.ts">WirelessPrivateWirelessGateway</a></code>
- <code><a href="./src/resources/private-wireless-gateways.ts">PrivateWirelessGatewayCreateResponse</a></code>
- <code><a href="./src/resources/private-wireless-gateways.ts">PrivateWirelessGatewayRetrieveResponse</a></code>
- <code><a href="./src/resources/private-wireless-gateways.ts">PrivateWirelessGatewayDeleteResponse</a></code>

Methods:

- <code title="get /private_wireless_gateways">client.privateWirelessGateways.<a href="./src/resources/private-wireless-gateways.ts">list</a>({ ...params }) -> WirelessPrivateWirelessGatewaysDefaultFlatPagination</code>
- <code title="post /private_wireless_gateways">client.privateWirelessGateways.<a href="./src/resources/private-wireless-gateways.ts">create</a>({ ...params }) -> PrivateWirelessGatewayCreateResponse</code>
- <code title="delete /private_wireless_gateways/{id}">client.privateWirelessGateways.<a href="./src/resources/private-wireless-gateways.ts">delete</a>(id) -> PrivateWirelessGatewayDeleteResponse</code>
- <code title="get /private_wireless_gateways/{id}">client.privateWirelessGateways.<a href="./src/resources/private-wireless-gateways.ts">retrieve</a>(id) -> PrivateWirelessGatewayRetrieveResponse</code>

# PublicInternetGateways

Types:

- <code><a href="./src/resources/public-internet-gateways.ts">NetworkInterface</a></code>
- <code><a href="./src/resources/public-internet-gateways.ts">NetworkInterfaceRegion</a></code>
- <code><a href="./src/resources/public-internet-gateways.ts">PublicInternetGateway</a></code>
- <code><a href="./src/resources/public-internet-gateways.ts">PublicInternetGatewayRead</a></code>
- <code><a href="./src/resources/public-internet-gateways.ts">PublicInternetGatewayCreateResponse</a></code>
- <code><a href="./src/resources/public-internet-gateways.ts">PublicInternetGatewayRetrieveResponse</a></code>
- <code><a href="./src/resources/public-internet-gateways.ts">PublicInternetGatewayDeleteResponse</a></code>

Methods:

- <code title="get /public_internet_gateways">client.publicInternetGateways.<a href="./src/resources/public-internet-gateways.ts">list</a>({ ...params }) -> PublicInternetGatewayReadsDefaultFlatPagination</code>
- <code title="post /public_internet_gateways">client.publicInternetGateways.<a href="./src/resources/public-internet-gateways.ts">create</a>({ ...params }) -> PublicInternetGatewayCreateResponse</code>
- <code title="delete /public_internet_gateways/{id}">client.publicInternetGateways.<a href="./src/resources/public-internet-gateways.ts">delete</a>(id) -> PublicInternetGatewayDeleteResponse</code>
- <code title="get /public_internet_gateways/{id}">client.publicInternetGateways.<a href="./src/resources/public-internet-gateways.ts">retrieve</a>(id) -> PublicInternetGatewayRetrieveResponse</code>

# Queues

Types:

- <code><a href="./src/resources/queues/queues.ts">Queue</a></code>
- <code><a href="./src/resources/queues/queues.ts">QueueCreateResponse</a></code>
- <code><a href="./src/resources/queues/queues.ts">QueueRetrieveResponse</a></code>
- <code><a href="./src/resources/queues/queues.ts">QueueUpdateResponse</a></code>

Methods:

- <code title="get /queues/{queue_name}">client.queues.<a href="./src/resources/queues/queues.ts">retrieve</a>(queueName) -> QueueRetrieveResponse</code>
- <code title="get /queues">client.queues.<a href="./src/resources/queues/queues.ts">list</a>({ ...params }) -> QueuesDefaultFlatPagination</code>
- <code title="post /queues">client.queues.<a href="./src/resources/queues/queues.ts">create</a>({ ...params }) -> QueueCreateResponse</code>
- <code title="delete /queues/{queue_name}">client.queues.<a href="./src/resources/queues/queues.ts">delete</a>(queueName) -> void</code>
- <code title="post /queues/{queue_name}">client.queues.<a href="./src/resources/queues/queues.ts">update</a>(queueName, { ...params }) -> QueueUpdateResponse</code>

## Calls

Types:

- <code><a href="./src/resources/queues/calls.ts">QueueCall</a></code>
- <code><a href="./src/resources/queues/calls.ts">CallRetrieveResponse</a></code>

Methods:

- <code title="get /queues/{queue_name}/calls">client.queues.calls.<a href="./src/resources/queues/calls.ts">list</a>(queueName, { ...params }) -> QueueCallsDefaultFlatPagination</code>
- <code title="get /queues/{queue_name}/calls/{call_control_id}">client.queues.calls.<a href="./src/resources/queues/calls.ts">retrieve</a>(callControlID, { ...params }) -> CallRetrieveResponse</code>
- <code title="delete /queues/{queue_name}/calls/{call_control_id}">client.queues.calls.<a href="./src/resources/queues/calls.ts">remove</a>(callControlID, { ...params }) -> void</code>
- <code title="patch /queues/{queue_name}/calls/{call_control_id}">client.queues.calls.<a href="./src/resources/queues/calls.ts">update</a>(callControlID, { ...params }) -> void</code>

# Rcs

## Agents

Types:

- <code><a href="./src/resources/rcs/agents/agents.ts">AgentCampaignConfiguration</a></code>
- <code><a href="./src/resources/rcs/agents/agents.ts">AgentConfiguration</a></code>
- <code><a href="./src/resources/rcs/agents/agents.ts">AgentConsentConfiguration</a></code>
- <code><a href="./src/resources/rcs/agents/agents.ts">AgentEmailContact</a></code>
- <code><a href="./src/resources/rcs/agents/agents.ts">AgentInteraction</a></code>
- <code><a href="./src/resources/rcs/agents/agents.ts">AgentPhoneContact</a></code>
- <code><a href="./src/resources/rcs/agents/agents.ts">AgentResponse</a></code>
- <code><a href="./src/resources/rcs/agents/agents.ts">AgentSubmissionStatus</a></code>
- <code><a href="./src/resources/rcs/agents/agents.ts">AgentTestingConfiguration</a></code>
- <code><a href="./src/resources/rcs/agents/agents.ts">AgentUseCase</a></code>
- <code><a href="./src/resources/rcs/agents/agents.ts">AgentWebsiteContact</a></code>
- <code><a href="./src/resources/rcs/agents/agents.ts">CapabilitiesResponse</a></code>
- <code><a href="./src/resources/rcs/agents/agents.ts">CarrierApprovalResponse</a></code>
- <code><a href="./src/resources/rcs/agents/agents.ts">RcsAgent</a></code>
- <code><a href="./src/resources/rcs/agents/agents.ts">RcsAgentResponse</a></code>
- <code><a href="./src/resources/rcs/agents/agents.ts">AgentListResponse</a></code>
- <code><a href="./src/resources/rcs/agents/agents.ts">AgentRetrieveCarrierApprovalsResponse</a></code>

Methods:

- <code title="get /rcs/agents">client.rcs.agents.<a href="./src/resources/rcs/agents/agents.ts">list</a>({ ...params }) -> AgentListResponse</code>
- <code title="post /rcs/agents">client.rcs.agents.<a href="./src/resources/rcs/agents/agents.ts">create</a>({ ...params }) -> AgentResponse</code>
- <code title="get /rcs/agents/{id}">client.rcs.agents.<a href="./src/resources/rcs/agents/agents.ts">retrieve</a>(id) -> AgentResponse</code>
- <code title="patch /rcs/agents/{id}">client.rcs.agents.<a href="./src/resources/rcs/agents/agents.ts">update</a>(id, { ...params }) -> AgentResponse</code>
- <code title="get /rcs/agents/{id}/carrier_approvals">client.rcs.agents.<a href="./src/resources/rcs/agents/agents.ts">retrieveCarrierApprovals</a>(id) -> AgentRetrieveCarrierApprovalsResponse</code>
- <code title="post /rcs/agents/{id}/launch">client.rcs.agents.<a href="./src/resources/rcs/agents/agents.ts">launch</a>(id, { ...params }) -> AgentResponse</code>
- <code title="post /rcs/agents/{id}/submit">client.rcs.agents.<a href="./src/resources/rcs/agents/agents.ts">submit</a>(id) -> AgentResponse</code>

### TestDevices

Types:

- <code><a href="./src/resources/rcs/agents/test-devices.ts">TestDeviceResponse</a></code>
- <code><a href="./src/resources/rcs/agents/test-devices.ts">TestDeviceListResponse</a></code>

Methods:

- <code title="get /rcs/agents/{id}/test_devices">client.rcs.agents.testDevices.<a href="./src/resources/rcs/agents/test-devices.ts">list</a>(id) -> TestDeviceListResponse</code>
- <code title="post /rcs/agents/{id}/test_devices">client.rcs.agents.testDevices.<a href="./src/resources/rcs/agents/test-devices.ts">create</a>(id, { ...params }) -> TestDeviceResponse</code>
- <code title="delete /rcs/agents/{id}/test_devices/{test_device_id}">client.rcs.agents.testDevices.<a href="./src/resources/rcs/agents/test-devices.ts">delete</a>(testDeviceID, { ...params }) -> void</code>

## Brands

Types:

- <code><a href="./src/resources/rcs/brands.ts">BrandAddress</a></code>
- <code><a href="./src/resources/rcs/brands.ts">BrandContact</a></code>
- <code><a href="./src/resources/rcs/brands.ts">BrandIdentifier</a></code>
- <code><a href="./src/resources/rcs/brands.ts">BrandLegalEntityType</a></code>
- <code><a href="./src/resources/rcs/brands.ts">BrandOrganizationType</a></code>
- <code><a href="./src/resources/rcs/brands.ts">BrandResponse</a></code>
- <code><a href="./src/resources/rcs/brands.ts">EinBrandIdentifier</a></code>
- <code><a href="./src/resources/rcs/brands.ts">StockSymbolBrandIdentifier</a></code>
- <code><a href="./src/resources/rcs/brands.ts">BrandListResponse</a></code>

Methods:

- <code title="get /rcs/brands">client.rcs.brands.<a href="./src/resources/rcs/brands.ts">list</a>() -> BrandListResponse</code>
- <code title="post /rcs/brands">client.rcs.brands.<a href="./src/resources/rcs/brands.ts">create</a>({ ...params }) -> BrandResponse</code>
- <code title="get /rcs/brands/{id}">client.rcs.brands.<a href="./src/resources/rcs/brands.ts">retrieve</a>(id) -> BrandResponse</code>
- <code title="patch /rcs/brands/{id}">client.rcs.brands.<a href="./src/resources/rcs/brands.ts">update</a>(id, { ...params }) -> BrandResponse</code>
- <code title="post /rcs/brands/{id}/submit">client.rcs.brands.<a href="./src/resources/rcs/brands.ts">submit</a>(id) -> BrandResponse</code>

# RecordingTranscriptions

Types:

- <code><a href="./src/resources/recording-transcriptions.ts">RecordingTranscription</a></code>
- <code><a href="./src/resources/recording-transcriptions.ts">RecordingTranscriptionRetrieveResponse</a></code>
- <code><a href="./src/resources/recording-transcriptions.ts">RecordingTranscriptionDeleteResponse</a></code>

Methods:

- <code title="get /recording_transcriptions">client.recordingTranscriptions.<a href="./src/resources/recording-transcriptions.ts">list</a>({ ...params }) -> RecordingTranscriptionsDefaultFlatPagination</code>
- <code title="delete /recording_transcriptions/{recording_transcription_id}">client.recordingTranscriptions.<a href="./src/resources/recording-transcriptions.ts">delete</a>(recordingTranscriptionID) -> RecordingTranscriptionDeleteResponse</code>
- <code title="get /recording_transcriptions/{recording_transcription_id}">client.recordingTranscriptions.<a href="./src/resources/recording-transcriptions.ts">retrieve</a>(recordingTranscriptionID) -> RecordingTranscriptionRetrieveResponse</code>

# Recordings

Types:

- <code><a href="./src/resources/recordings/recordings.ts">RecordingResponse</a></code>
- <code><a href="./src/resources/recordings/recordings.ts">RecordingResponseData</a></code>

Methods:

- <code title="get /recordings">client.recordings.<a href="./src/resources/recordings/recordings.ts">list</a>({ ...params }) -> RecordingResponseDataDefaultFlatPagination</code>
- <code title="delete /recordings/{recording_id}">client.recordings.<a href="./src/resources/recordings/recordings.ts">delete</a>(recordingID) -> RecordingResponse</code>
- <code title="get /recordings/{recording_id}">client.recordings.<a href="./src/resources/recordings/recordings.ts">retrieve</a>(recordingID) -> RecordingResponse</code>

## Actions

Types:

- <code><a href="./src/resources/recordings/actions.ts">ActionDeleteResponse</a></code>

Methods:

- <code title="post /recordings/actions/delete">client.recordings.actions.<a href="./src/resources/recordings/actions.ts">delete</a>({ ...params }) -> ActionDeleteResponse</code>

# Regions

Types:

- <code><a href="./src/resources/regions.ts">RegionListResponse</a></code>

Methods:

- <code title="get /regions">client.regions.<a href="./src/resources/regions.ts">list</a>() -> RegionListResponse</code>

# RegulatoryRequirements

Types:

- <code><a href="./src/resources/regulatory-requirements.ts">RegulatoryRequirementRetrieveResponse</a></code>

Methods:

- <code title="get /regulatory_requirements">client.regulatoryRequirements.<a href="./src/resources/regulatory-requirements.ts">retrieve</a>({ ...params }) -> RegulatoryRequirementRetrieveResponse</code>

# Reports

## CdrUsageReports

Types:

- <code><a href="./src/resources/reports/cdr-usage-reports.ts">CdrUsageReportFetchSyncResponse</a></code>

Methods:

- <code title="get /reports/cdr_usage_reports/sync">client.reports.cdrUsageReports.<a href="./src/resources/reports/cdr-usage-reports.ts">fetchSync</a>({ ...params }) -> CdrUsageReportFetchSyncResponse</code>

## MdrUsageReports

Types:

- <code><a href="./src/resources/reports/mdr-usage-reports.ts">MdrUsageReport</a></code>
- <code><a href="./src/resources/reports/mdr-usage-reports.ts">PaginationMetaReporting</a></code>
- <code><a href="./src/resources/reports/mdr-usage-reports.ts">ReportingPaginationMeta77109e5d17</a></code>
- <code><a href="./src/resources/reports/mdr-usage-reports.ts">MdrUsageReportCreateResponse</a></code>
- <code><a href="./src/resources/reports/mdr-usage-reports.ts">MdrUsageReportRetrieveResponse</a></code>
- <code><a href="./src/resources/reports/mdr-usage-reports.ts">MdrUsageReportDeleteResponse</a></code>
- <code><a href="./src/resources/reports/mdr-usage-reports.ts">MdrUsageReportFetchSyncResponse</a></code>

Methods:

- <code title="get /reports/mdr_usage_reports">client.reports.mdrUsageReports.<a href="./src/resources/reports/mdr-usage-reports.ts">list</a>({ ...params }) -> MdrUsageReportsDefaultFlatPagination</code>
- <code title="post /reports/mdr_usage_reports">client.reports.mdrUsageReports.<a href="./src/resources/reports/mdr-usage-reports.ts">create</a>({ ...params }) -> MdrUsageReportCreateResponse</code>
- <code title="get /reports/mdr_usage_reports/sync">client.reports.mdrUsageReports.<a href="./src/resources/reports/mdr-usage-reports.ts">fetchSync</a>({ ...params }) -> MdrUsageReportFetchSyncResponse</code>
- <code title="delete /reports/mdr_usage_reports/{id}">client.reports.mdrUsageReports.<a href="./src/resources/reports/mdr-usage-reports.ts">delete</a>(id) -> MdrUsageReportDeleteResponse</code>
- <code title="get /reports/mdr_usage_reports/{id}">client.reports.mdrUsageReports.<a href="./src/resources/reports/mdr-usage-reports.ts">retrieve</a>(id) -> MdrUsageReportRetrieveResponse</code>

# SpeechToText

Types:

- <code><a href="./src/resources/speech-to-text.ts">SttServiceType</a></code>
- <code><a href="./src/resources/speech-to-text.ts">TranscribeClientEvent</a></code>
- <code><a href="./src/resources/speech-to-text.ts">TranscribeServerEvent</a></code>
- <code><a href="./src/resources/speech-to-text.ts">SpeechToTextListProvidersResponse</a></code>

Methods:

- <code title="get /speech-to-text/providers">client.speechToText.<a href="./src/resources/speech-to-text.ts">listProviders</a>({ ...params }) -> SpeechToTextListProvidersResponse</code>
- <code title="get /speech-to-text/transcription">client.speechToText.<a href="./src/resources/speech-to-text.ts">retrieveTranscription</a>({ ...params }) -> void</code>

# RequirementGroups

Types:

- <code><a href="./src/resources/requirement-groups.ts">RequirementGroup</a></code>
- <code><a href="./src/resources/requirement-groups.ts">UserRequirement</a></code>
- <code><a href="./src/resources/requirement-groups.ts">RequirementGroupListResponse</a></code>

Methods:

- <code title="get /requirement_groups">client.requirementGroups.<a href="./src/resources/requirement-groups.ts">list</a>({ ...params }) -> RequirementGroupListResponse</code>
- <code title="post /requirement_groups">client.requirementGroups.<a href="./src/resources/requirement-groups.ts">create</a>({ ...params }) -> RequirementGroup</code>
- <code title="delete /requirement_groups/{id}">client.requirementGroups.<a href="./src/resources/requirement-groups.ts">delete</a>(id) -> RequirementGroup</code>
- <code title="get /requirement_groups/{id}">client.requirementGroups.<a href="./src/resources/requirement-groups.ts">retrieve</a>(id) -> RequirementGroup</code>
- <code title="patch /requirement_groups/{id}">client.requirementGroups.<a href="./src/resources/requirement-groups.ts">update</a>(id, { ...params }) -> RequirementGroup</code>
- <code title="post /requirement_groups/{id}/submit_for_approval">client.requirementGroups.<a href="./src/resources/requirement-groups.ts">submitForApproval</a>(id) -> RequirementGroup</code>

# RequirementTypes

Types:

- <code><a href="./src/resources/requirement-types.ts">RequirementTypeRetrieveResponse</a></code>
- <code><a href="./src/resources/requirement-types.ts">RequirementTypeListResponse</a></code>

Methods:

- <code title="get /requirement_types">client.requirementTypes.<a href="./src/resources/requirement-types.ts">list</a>({ ...params }) -> RequirementTypeListResponse</code>
- <code title="get /requirement_types/{id}">client.requirementTypes.<a href="./src/resources/requirement-types.ts">retrieve</a>(id) -> RequirementTypeRetrieveResponse</code>

# Requirements

Types:

- <code><a href="./src/resources/requirements.ts">DocReqsRequirement</a></code>
- <code><a href="./src/resources/requirements.ts">RequirementRetrieveResponse</a></code>

Methods:

- <code title="get /requirements">client.requirements.<a href="./src/resources/requirements.ts">list</a>({ ...params }) -> DocReqsRequirementsDefaultFlatPagination</code>
- <code title="get /requirements/{id}">client.requirements.<a href="./src/resources/requirements.ts">retrieve</a>(id, { ...params }) -> RequirementRetrieveResponse</code>

# RoomCompositions

Types:

- <code><a href="./src/resources/room-compositions.ts">RoomComposition</a></code>
- <code><a href="./src/resources/room-compositions.ts">VideoRegion</a></code>
- <code><a href="./src/resources/room-compositions.ts">RoomCompositionCreateResponse</a></code>
- <code><a href="./src/resources/room-compositions.ts">RoomCompositionRetrieveResponse</a></code>

Methods:

- <code title="get /room_compositions">client.roomCompositions.<a href="./src/resources/room-compositions.ts">list</a>({ ...params }) -> RoomCompositionsDefaultFlatPagination</code>
- <code title="post /room_compositions">client.roomCompositions.<a href="./src/resources/room-compositions.ts">create</a>({ ...params }) -> RoomCompositionCreateResponse</code>
- <code title="delete /room_compositions/{room_composition_id}">client.roomCompositions.<a href="./src/resources/room-compositions.ts">delete</a>(roomCompositionID) -> void</code>
- <code title="get /room_compositions/{room_composition_id}">client.roomCompositions.<a href="./src/resources/room-compositions.ts">retrieve</a>(roomCompositionID) -> RoomCompositionRetrieveResponse</code>

# RoomParticipants

Types:

- <code><a href="./src/resources/room-participants.ts">RoomParticipantRetrieveResponse</a></code>

Methods:

- <code title="get /room_participants">client.roomParticipants.<a href="./src/resources/room-participants.ts">list</a>({ ...params }) -> RoomParticipantsDefaultFlatPagination</code>
- <code title="get /room_participants/{room_participant_id}">client.roomParticipants.<a href="./src/resources/room-participants.ts">retrieve</a>(roomParticipantID) -> RoomParticipantRetrieveResponse</code>

# RoomRecordings

Types:

- <code><a href="./src/resources/room-recordings.ts">RoomRecording</a></code>
- <code><a href="./src/resources/room-recordings.ts">RoomRecordingRetrieveResponse</a></code>
- <code><a href="./src/resources/room-recordings.ts">RoomRecordingDeleteBulkResponse</a></code>

Methods:

- <code title="delete /room_recordings">client.roomRecordings.<a href="./src/resources/room-recordings.ts">deleteBulk</a>({ ...params }) -> RoomRecordingDeleteBulkResponse</code>
- <code title="get /room_recordings">client.roomRecordings.<a href="./src/resources/room-recordings.ts">list</a>({ ...params }) -> RoomRecordingsDefaultFlatPagination</code>
- <code title="delete /room_recordings/{room_recording_id}">client.roomRecordings.<a href="./src/resources/room-recordings.ts">delete</a>(roomRecordingID) -> void</code>
- <code title="get /room_recordings/{room_recording_id}">client.roomRecordings.<a href="./src/resources/room-recordings.ts">retrieve</a>(roomRecordingID) -> RoomRecordingRetrieveResponse</code>

# Rooms

Types:

- <code><a href="./src/resources/rooms/rooms.ts">Room</a></code>
- <code><a href="./src/resources/rooms/rooms.ts">RoomSession</a></code>
- <code><a href="./src/resources/rooms/rooms.ts">RoomCreateResponse</a></code>
- <code><a href="./src/resources/rooms/rooms.ts">RoomRetrieveResponse</a></code>
- <code><a href="./src/resources/rooms/rooms.ts">RoomUpdateResponse</a></code>

Methods:

- <code title="get /rooms">client.rooms.<a href="./src/resources/rooms/rooms.ts">list</a>({ ...params }) -> RoomsDefaultFlatPagination</code>
- <code title="post /rooms">client.rooms.<a href="./src/resources/rooms/rooms.ts">create</a>({ ...params }) -> RoomCreateResponse</code>
- <code title="delete /rooms/{room_id}">client.rooms.<a href="./src/resources/rooms/rooms.ts">delete</a>(roomID) -> void</code>
- <code title="get /rooms/{room_id}">client.rooms.<a href="./src/resources/rooms/rooms.ts">retrieve</a>(roomID, { ...params }) -> RoomRetrieveResponse</code>
- <code title="patch /rooms/{room_id}">client.rooms.<a href="./src/resources/rooms/rooms.ts">update</a>(roomID, { ...params }) -> RoomUpdateResponse</code>

## Actions

Types:

- <code><a href="./src/resources/rooms/actions.ts">ActionGenerateJoinClientTokenResponse</a></code>
- <code><a href="./src/resources/rooms/actions.ts">ActionRefreshClientTokenResponse</a></code>

Methods:

- <code title="post /rooms/{room_id}/actions/generate_join_client_token">client.rooms.actions.<a href="./src/resources/rooms/actions.ts">generateJoinClientToken</a>(roomID, { ...params }) -> ActionGenerateJoinClientTokenResponse</code>
- <code title="post /rooms/{room_id}/actions/refresh_client_token">client.rooms.actions.<a href="./src/resources/rooms/actions.ts">refreshClientToken</a>(roomID, { ...params }) -> ActionRefreshClientTokenResponse</code>

## Sessions

Types:

- <code><a href="./src/resources/rooms/sessions/sessions.ts">SessionRetrieveResponse</a></code>

Methods:

- <code title="get /room_sessions">client.rooms.sessions.<a href="./src/resources/rooms/sessions/sessions.ts">list0</a>({ ...params }) -> RoomSessionsDefaultFlatPagination</code>
- <code title="get /rooms/{room_id}/sessions">client.rooms.sessions.<a href="./src/resources/rooms/sessions/sessions.ts">list1</a>(roomID, { ...params }) -> RoomSessionsDefaultFlatPagination</code>
- <code title="get /room_sessions/{room_session_id}">client.rooms.sessions.<a href="./src/resources/rooms/sessions/sessions.ts">retrieve</a>(roomSessionID, { ...params }) -> SessionRetrieveResponse</code>
- <code title="get /room_sessions/{room_session_id}/participants">client.rooms.sessions.<a href="./src/resources/rooms/sessions/sessions.ts">retrieveParticipants</a>(roomSessionID, { ...params }) -> RoomParticipantsDefaultFlatPagination</code>

### Actions

Types:

- <code><a href="./src/resources/rooms/sessions/actions.ts">ActionsParticipantsRequest</a></code>
- <code><a href="./src/resources/rooms/sessions/actions.ts">ActionEndResponse</a></code>
- <code><a href="./src/resources/rooms/sessions/actions.ts">ActionKickResponse</a></code>
- <code><a href="./src/resources/rooms/sessions/actions.ts">ActionMuteResponse</a></code>
- <code><a href="./src/resources/rooms/sessions/actions.ts">ActionUnmuteResponse</a></code>

Methods:

- <code title="post /room_sessions/{room_session_id}/actions/end">client.rooms.sessions.actions.<a href="./src/resources/rooms/sessions/actions.ts">end</a>(roomSessionID) -> ActionEndResponse</code>
- <code title="post /room_sessions/{room_session_id}/actions/kick">client.rooms.sessions.actions.<a href="./src/resources/rooms/sessions/actions.ts">kick</a>(roomSessionID, { ...params }) -> ActionKickResponse</code>
- <code title="post /room_sessions/{room_session_id}/actions/mute">client.rooms.sessions.actions.<a href="./src/resources/rooms/sessions/actions.ts">mute</a>(roomSessionID, { ...params }) -> ActionMuteResponse</code>
- <code title="post /room_sessions/{room_session_id}/actions/unmute">client.rooms.sessions.actions.<a href="./src/resources/rooms/sessions/actions.ts">unmute</a>(roomSessionID, { ...params }) -> ActionUnmuteResponse</code>

# Seti

Types:

- <code><a href="./src/resources/seti.ts">SetiRetrieveBlackBoxTestResultsResponse</a></code>

Methods:

- <code title="get /seti/black_box_test_results">client.seti.<a href="./src/resources/seti.ts">retrieveBlackBoxTestResults</a>({ ...params }) -> SetiRetrieveBlackBoxTestResultsResponse</code>

# ShortCodes

Types:

- <code><a href="./src/resources/short-codes.ts">ShortCodeRetrieveResponse</a></code>
- <code><a href="./src/resources/short-codes.ts">ShortCodeUpdateResponse</a></code>

Methods:

- <code title="get /short_codes">client.shortCodes.<a href="./src/resources/short-codes.ts">list</a>({ ...params }) -> ShortCodesDefaultFlatPagination</code>
- <code title="get /short_codes/{id}">client.shortCodes.<a href="./src/resources/short-codes.ts">retrieve</a>(id) -> ShortCodeRetrieveResponse</code>
- <code title="patch /short_codes/{id}">client.shortCodes.<a href="./src/resources/short-codes.ts">update</a>(id, { ...params }) -> ShortCodeUpdateResponse</code>

# SimCardDataUsageNotifications

Types:

- <code><a href="./src/resources/sim-card-data-usage-notifications.ts">SimCardDataUsageNotification</a></code>
- <code><a href="./src/resources/sim-card-data-usage-notifications.ts">SimCardDataUsageNotificationCreateResponse</a></code>
- <code><a href="./src/resources/sim-card-data-usage-notifications.ts">SimCardDataUsageNotificationRetrieveResponse</a></code>
- <code><a href="./src/resources/sim-card-data-usage-notifications.ts">SimCardDataUsageNotificationUpdateResponse</a></code>
- <code><a href="./src/resources/sim-card-data-usage-notifications.ts">SimCardDataUsageNotificationDeleteResponse</a></code>

Methods:

- <code title="get /sim_card_data_usage_notifications">client.simCardDataUsageNotifications.<a href="./src/resources/sim-card-data-usage-notifications.ts">list</a>({ ...params }) -> SimCardDataUsageNotificationsDefaultFlatPagination</code>
- <code title="post /sim_card_data_usage_notifications">client.simCardDataUsageNotifications.<a href="./src/resources/sim-card-data-usage-notifications.ts">create</a>({ ...params }) -> SimCardDataUsageNotificationCreateResponse</code>
- <code title="delete /sim_card_data_usage_notifications/{id}">client.simCardDataUsageNotifications.<a href="./src/resources/sim-card-data-usage-notifications.ts">delete</a>(id) -> SimCardDataUsageNotificationDeleteResponse</code>
- <code title="get /sim_card_data_usage_notifications/{id}">client.simCardDataUsageNotifications.<a href="./src/resources/sim-card-data-usage-notifications.ts">retrieve</a>(id) -> SimCardDataUsageNotificationRetrieveResponse</code>
- <code title="patch /sim_card_data_usage_notifications/{id}">client.simCardDataUsageNotifications.<a href="./src/resources/sim-card-data-usage-notifications.ts">update</a>(simCardDataUsageNotificationID, { ...params }) -> SimCardDataUsageNotificationUpdateResponse</code>

# SimCardGroups

Types:

- <code><a href="./src/resources/sim-card-groups/sim-card-groups.ts">ConsumedData</a></code>
- <code><a href="./src/resources/sim-card-groups/sim-card-groups.ts">SimCardGroup</a></code>
- <code><a href="./src/resources/sim-card-groups/sim-card-groups.ts">SimCardGroupCreateResponse</a></code>
- <code><a href="./src/resources/sim-card-groups/sim-card-groups.ts">SimCardGroupRetrieveResponse</a></code>
- <code><a href="./src/resources/sim-card-groups/sim-card-groups.ts">SimCardGroupUpdateResponse</a></code>
- <code><a href="./src/resources/sim-card-groups/sim-card-groups.ts">SimCardGroupListResponse</a></code>
- <code><a href="./src/resources/sim-card-groups/sim-card-groups.ts">SimCardGroupDeleteResponse</a></code>

Methods:

- <code title="get /sim_card_groups">client.simCardGroups.<a href="./src/resources/sim-card-groups/sim-card-groups.ts">list</a>({ ...params }) -> SimCardGroupListResponsesDefaultFlatPagination</code>
- <code title="post /sim_card_groups">client.simCardGroups.<a href="./src/resources/sim-card-groups/sim-card-groups.ts">create</a>({ ...params }) -> SimCardGroupCreateResponse</code>
- <code title="delete /sim_card_groups/{id}">client.simCardGroups.<a href="./src/resources/sim-card-groups/sim-card-groups.ts">delete</a>(id) -> SimCardGroupDeleteResponse</code>
- <code title="get /sim_card_groups/{id}">client.simCardGroups.<a href="./src/resources/sim-card-groups/sim-card-groups.ts">retrieve</a>(id, { ...params }) -> SimCardGroupRetrieveResponse</code>
- <code title="patch /sim_card_groups/{id}">client.simCardGroups.<a href="./src/resources/sim-card-groups/sim-card-groups.ts">update</a>(id, { ...params }) -> SimCardGroupUpdateResponse</code>

## Actions

Types:

- <code><a href="./src/resources/sim-card-groups/actions.ts">SimCardGroupAction</a></code>
- <code><a href="./src/resources/sim-card-groups/actions.ts">ActionRetrieveResponse</a></code>
- <code><a href="./src/resources/sim-card-groups/actions.ts">ActionRemovePrivateWirelessGatewayResponse</a></code>
- <code><a href="./src/resources/sim-card-groups/actions.ts">ActionRemoveWirelessBlocklistResponse</a></code>
- <code><a href="./src/resources/sim-card-groups/actions.ts">ActionSetPrivateWirelessGatewayResponse</a></code>
- <code><a href="./src/resources/sim-card-groups/actions.ts">ActionSetWirelessBlocklistResponse</a></code>

Methods:

- <code title="get /sim_card_group_actions">client.simCardGroups.actions.<a href="./src/resources/sim-card-groups/actions.ts">list</a>({ ...params }) -> SimCardGroupActionsDefaultFlatPagination</code>
- <code title="get /sim_card_group_actions/{id}">client.simCardGroups.actions.<a href="./src/resources/sim-card-groups/actions.ts">retrieve</a>(id) -> ActionRetrieveResponse</code>
- <code title="post /sim_card_groups/{id}/actions/remove_private_wireless_gateway">client.simCardGroups.actions.<a href="./src/resources/sim-card-groups/actions.ts">removePrivateWirelessGateway</a>(id) -> ActionRemovePrivateWirelessGatewayResponse</code>
- <code title="post /sim_card_groups/{id}/actions/remove_wireless_blocklist">client.simCardGroups.actions.<a href="./src/resources/sim-card-groups/actions.ts">removeWirelessBlocklist</a>(id) -> ActionRemoveWirelessBlocklistResponse</code>
- <code title="post /sim_card_groups/{id}/actions/set_private_wireless_gateway">client.simCardGroups.actions.<a href="./src/resources/sim-card-groups/actions.ts">setPrivateWirelessGateway</a>(id, { ...params }) -> ActionSetPrivateWirelessGatewayResponse</code>
- <code title="post /sim_card_groups/{id}/actions/set_wireless_blocklist">client.simCardGroups.actions.<a href="./src/resources/sim-card-groups/actions.ts">setWirelessBlocklist</a>(id, { ...params }) -> ActionSetWirelessBlocklistResponse</code>

# SimCardOrderPreview

Types:

- <code><a href="./src/resources/sim-card-order-preview.ts">SimCardOrderPreviewPreviewResponse</a></code>

Methods:

- <code title="post /sim_card_order_preview">client.simCardOrderPreview.<a href="./src/resources/sim-card-order-preview.ts">preview</a>({ ...params }) -> SimCardOrderPreviewPreviewResponse</code>

# SimCardOrders

Types:

- <code><a href="./src/resources/sim-card-orders.ts">SimCardOrder</a></code>
- <code><a href="./src/resources/sim-card-orders.ts">SimCardOrderCreateResponse</a></code>
- <code><a href="./src/resources/sim-card-orders.ts">SimCardOrderRetrieveResponse</a></code>

Methods:

- <code title="get /sim_card_orders">client.simCardOrders.<a href="./src/resources/sim-card-orders.ts">list</a>({ ...params }) -> SimCardOrdersDefaultFlatPagination</code>
- <code title="post /sim_card_orders">client.simCardOrders.<a href="./src/resources/sim-card-orders.ts">create</a>({ ...params }) -> SimCardOrderCreateResponse</code>
- <code title="get /sim_card_orders/{id}">client.simCardOrders.<a href="./src/resources/sim-card-orders.ts">retrieve</a>(id) -> SimCardOrderRetrieveResponse</code>

# SimCards

Types:

- <code><a href="./src/resources/sim-cards/sim-cards.ts">SimCard</a></code>
- <code><a href="./src/resources/sim-cards/sim-cards.ts">SimCardRetrieveResponse</a></code>
- <code><a href="./src/resources/sim-cards/sim-cards.ts">SimCardUpdateResponse</a></code>
- <code><a href="./src/resources/sim-cards/sim-cards.ts">SimCardDeleteResponse</a></code>
- <code><a href="./src/resources/sim-cards/sim-cards.ts">SimCardGetActivationCodeResponse</a></code>
- <code><a href="./src/resources/sim-cards/sim-cards.ts">SimCardGetDeviceDetailsResponse</a></code>
- <code><a href="./src/resources/sim-cards/sim-cards.ts">SimCardGetPublicIPResponse</a></code>
- <code><a href="./src/resources/sim-cards/sim-cards.ts">SimCardListWirelessConnectivityLogsResponse</a></code>

Methods:

- <code title="get /sim_cards">client.simCards.<a href="./src/resources/sim-cards/sim-cards.ts">list</a>({ ...params }) -> SimpleSimCardsDefaultFlatPagination</code>
- <code title="delete /sim_cards/{id}">client.simCards.<a href="./src/resources/sim-cards/sim-cards.ts">delete</a>(id, { ...params }) -> SimCardDeleteResponse</code>
- <code title="get /sim_cards/{id}">client.simCards.<a href="./src/resources/sim-cards/sim-cards.ts">retrieve</a>(id, { ...params }) -> SimCardRetrieveResponse</code>
- <code title="patch /sim_cards/{id}">client.simCards.<a href="./src/resources/sim-cards/sim-cards.ts">update</a>(simCardID, { ...params }) -> SimCardUpdateResponse</code>
- <code title="get /sim_cards/{id}/activation_code">client.simCards.<a href="./src/resources/sim-cards/sim-cards.ts">getActivationCode</a>(id) -> SimCardGetActivationCodeResponse</code>
- <code title="get /sim_cards/{id}/device_details">client.simCards.<a href="./src/resources/sim-cards/sim-cards.ts">getDeviceDetails</a>(id) -> SimCardGetDeviceDetailsResponse</code>
- <code title="get /sim_cards/{id}/public_ip">client.simCards.<a href="./src/resources/sim-cards/sim-cards.ts">getPublicIP</a>(id) -> SimCardGetPublicIPResponse</code>
- <code title="get /sim_cards/{id}/wireless_connectivity_logs">client.simCards.<a href="./src/resources/sim-cards/sim-cards.ts">listWirelessConnectivityLogs</a>(id, { ...params }) -> SimCardListWirelessConnectivityLogsResponsesDefaultFlatPagination</code>

## Actions

Types:

- <code><a href="./src/resources/sim-cards/actions.ts">BulkSimCardAction</a></code>
- <code><a href="./src/resources/sim-cards/actions.ts">SimCardAction</a></code>
- <code><a href="./src/resources/sim-cards/actions.ts">ActionRetrieveResponse</a></code>
- <code><a href="./src/resources/sim-cards/actions.ts">ActionBulkDisableVoiceResponse</a></code>
- <code><a href="./src/resources/sim-cards/actions.ts">ActionBulkEnableVoiceResponse</a></code>
- <code><a href="./src/resources/sim-cards/actions.ts">ActionBulkSetPublicIPsResponse</a></code>
- <code><a href="./src/resources/sim-cards/actions.ts">ActionDisableResponse</a></code>
- <code><a href="./src/resources/sim-cards/actions.ts">ActionDisableVoiceResponse</a></code>
- <code><a href="./src/resources/sim-cards/actions.ts">ActionEnableResponse</a></code>
- <code><a href="./src/resources/sim-cards/actions.ts">ActionEnableVoiceResponse</a></code>
- <code><a href="./src/resources/sim-cards/actions.ts">ActionRemovePublicIPResponse</a></code>
- <code><a href="./src/resources/sim-cards/actions.ts">ActionSetPublicIPResponse</a></code>
- <code><a href="./src/resources/sim-cards/actions.ts">ActionSetStandbyResponse</a></code>
- <code><a href="./src/resources/sim-cards/actions.ts">ActionValidateRegistrationCodesResponse</a></code>

Methods:

- <code title="get /sim_card_actions">client.simCards.actions.<a href="./src/resources/sim-cards/actions.ts">list</a>({ ...params }) -> SimCardActionsDefaultFlatPagination</code>
- <code title="get /sim_card_actions/{id}">client.simCards.actions.<a href="./src/resources/sim-cards/actions.ts">retrieve</a>(id) -> ActionRetrieveResponse</code>
- <code title="post /sim_cards/actions/bulk_set_public_ips">client.simCards.actions.<a href="./src/resources/sim-cards/actions.ts">bulkSetPublicIPs</a>({ ...params }) -> ActionBulkSetPublicIPsResponse</code>
- <code title="post /sim_cards/actions/validate_registration_codes">client.simCards.actions.<a href="./src/resources/sim-cards/actions.ts">validateRegistrationCodes</a>({ ...params }) -> ActionValidateRegistrationCodesResponse</code>
- <code title="post /sim_cards/{id}/actions/disable">client.simCards.actions.<a href="./src/resources/sim-cards/actions.ts">disable</a>(id) -> ActionDisableResponse</code>
- <code title="post /sim_cards/{id}/actions/enable">client.simCards.actions.<a href="./src/resources/sim-cards/actions.ts">enable</a>(id) -> ActionEnableResponse</code>
- <code title="post /sim_cards/{id}/actions/remove_public_ip">client.simCards.actions.<a href="./src/resources/sim-cards/actions.ts">removePublicIP</a>(id) -> ActionRemovePublicIPResponse</code>
- <code title="post /sim_cards/{id}/actions/set_public_ip">client.simCards.actions.<a href="./src/resources/sim-cards/actions.ts">setPublicIP</a>(id, { ...params }) -> ActionSetPublicIPResponse</code>
- <code title="post /sim_cards/{id}/actions/set_standby">client.simCards.actions.<a href="./src/resources/sim-cards/actions.ts">setStandby</a>(id) -> ActionSetStandbyResponse</code>
- <code title="post /sim_cards/actions/bulk_disable_voice">client.simCards.actions.<a href="./src/resources/sim-cards/actions.ts">bulkDisableVoice</a>({ ...params }) -> ActionBulkDisableVoiceResponse</code>
- <code title="post /sim_cards/actions/bulk_enable_voice">client.simCards.actions.<a href="./src/resources/sim-cards/actions.ts">bulkEnableVoice</a>({ ...params }) -> ActionBulkEnableVoiceResponse</code>
- <code title="post /sim_cards/{id}/actions/disable_voice">client.simCards.actions.<a href="./src/resources/sim-cards/actions.ts">disableVoice</a>(id) -> ActionDisableVoiceResponse</code>
- <code title="post /sim_cards/{id}/actions/enable_voice">client.simCards.actions.<a href="./src/resources/sim-cards/actions.ts">enableVoice</a>(id, { ...params }) -> ActionEnableVoiceResponse</code>

# SiprecConnectors

Types:

- <code><a href="./src/resources/siprec-connectors.ts">SiprecConnectorResponse</a></code>

Methods:

- <code title="post /siprec_connectors">client.siprecConnectors.<a href="./src/resources/siprec-connectors.ts">create</a>({ ...params }) -> SiprecConnectorResponse</code>
- <code title="delete /siprec_connectors/{connector_name}">client.siprecConnectors.<a href="./src/resources/siprec-connectors.ts">delete</a>(connectorName) -> void</code>
- <code title="get /siprec_connectors/{connector_name}">client.siprecConnectors.<a href="./src/resources/siprec-connectors.ts">retrieve</a>(connectorName) -> SiprecConnectorResponse</code>

# Storage

Types:

- <code><a href="./src/resources/storage/storage.ts">StorageListMigrationSourceCoverageResponse</a></code>

Methods:

- <code title="get /storage/migration_source_coverage">client.storage.<a href="./src/resources/storage/storage.ts">listMigrationSourceCoverage</a>() -> StorageListMigrationSourceCoverageResponse</code>

## Buckets

Types:

- <code><a href="./src/resources/storage/buckets/buckets.ts">BucketCreatePresignedURLResponse</a></code>

Methods:

- <code title="post /storage/buckets/{bucketName}/{objectName}/presigned_url">client.storage.buckets.<a href="./src/resources/storage/buckets/buckets.ts">createPresignedURL</a>(objectName, { ...params }) -> BucketCreatePresignedURLResponse</code>

### SslCertificate

Types:

- <code><a href="./src/resources/storage/buckets/ssl-certificate.ts">SslCertificate</a></code>
- <code><a href="./src/resources/storage/buckets/ssl-certificate.ts">SslCertificateCreateResponse</a></code>
- <code><a href="./src/resources/storage/buckets/ssl-certificate.ts">SslCertificateRetrieveResponse</a></code>
- <code><a href="./src/resources/storage/buckets/ssl-certificate.ts">SslCertificateDeleteResponse</a></code>

Methods:

- <code title="delete /storage/buckets/{bucketName}/ssl_certificate">client.storage.buckets.sslCertificate.<a href="./src/resources/storage/buckets/ssl-certificate.ts">delete</a>(bucketName) -> SslCertificateDeleteResponse</code>
- <code title="get /storage/buckets/{bucketName}/ssl_certificate">client.storage.buckets.sslCertificate.<a href="./src/resources/storage/buckets/ssl-certificate.ts">retrieve</a>(bucketName) -> SslCertificateRetrieveResponse</code>
- <code title="put /storage/buckets/{bucketName}/ssl_certificate">client.storage.buckets.sslCertificate.<a href="./src/resources/storage/buckets/ssl-certificate.ts">create</a>(bucketName, { ...params }) -> SslCertificateCreateResponse</code>

### Usage

Types:

- <code><a href="./src/resources/storage/buckets/usage.ts">PaginationMetaSimple</a></code>
- <code><a href="./src/resources/storage/buckets/usage.ts">UsageGetAPIUsageResponse</a></code>
- <code><a href="./src/resources/storage/buckets/usage.ts">UsageGetBucketUsageResponse</a></code>

Methods:

- <code title="get /storage/buckets/{bucketName}/usage/api">client.storage.buckets.usage.<a href="./src/resources/storage/buckets/usage.ts">getAPIUsage</a>(bucketName, { ...params }) -> UsageGetAPIUsageResponse</code>
- <code title="get /storage/buckets/{bucketName}/usage/storage">client.storage.buckets.usage.<a href="./src/resources/storage/buckets/usage.ts">getBucketUsage</a>(bucketName) -> UsageGetBucketUsageResponse</code>

## MigrationSources

Types:

- <code><a href="./src/resources/storage/migration-sources.ts">MigrationSourceParams</a></code>
- <code><a href="./src/resources/storage/migration-sources.ts">MigrationSourceCreateResponse</a></code>
- <code><a href="./src/resources/storage/migration-sources.ts">MigrationSourceRetrieveResponse</a></code>
- <code><a href="./src/resources/storage/migration-sources.ts">MigrationSourceListResponse</a></code>
- <code><a href="./src/resources/storage/migration-sources.ts">MigrationSourceDeleteResponse</a></code>

Methods:

- <code title="get /storage/migration_sources">client.storage.migrationSources.<a href="./src/resources/storage/migration-sources.ts">list</a>() -> MigrationSourceListResponse</code>
- <code title="post /storage/migration_sources">client.storage.migrationSources.<a href="./src/resources/storage/migration-sources.ts">create</a>({ ...params }) -> MigrationSourceCreateResponse</code>
- <code title="delete /storage/migration_sources/{id}">client.storage.migrationSources.<a href="./src/resources/storage/migration-sources.ts">delete</a>(id) -> MigrationSourceDeleteResponse</code>
- <code title="get /storage/migration_sources/{id}">client.storage.migrationSources.<a href="./src/resources/storage/migration-sources.ts">retrieve</a>(id) -> MigrationSourceRetrieveResponse</code>

## Migrations

Types:

- <code><a href="./src/resources/storage/migrations/migrations.ts">MigrationParams</a></code>
- <code><a href="./src/resources/storage/migrations/migrations.ts">MigrationCreateResponse</a></code>
- <code><a href="./src/resources/storage/migrations/migrations.ts">MigrationRetrieveResponse</a></code>
- <code><a href="./src/resources/storage/migrations/migrations.ts">MigrationListResponse</a></code>

Methods:

- <code title="get /storage/migrations">client.storage.migrations.<a href="./src/resources/storage/migrations/migrations.ts">list</a>() -> MigrationListResponse</code>
- <code title="post /storage/migrations">client.storage.migrations.<a href="./src/resources/storage/migrations/migrations.ts">create</a>({ ...params }) -> MigrationCreateResponse</code>
- <code title="get /storage/migrations/{id}">client.storage.migrations.<a href="./src/resources/storage/migrations/migrations.ts">retrieve</a>(id) -> MigrationRetrieveResponse</code>

### Actions

Types:

- <code><a href="./src/resources/storage/migrations/actions.ts">ActionStopResponse</a></code>

Methods:

- <code title="post /storage/migrations/{id}/actions/stop">client.storage.migrations.actions.<a href="./src/resources/storage/migrations/actions.ts">stop</a>(id) -> ActionStopResponse</code>

## Kvs

Types:

- <code><a href="./src/resources/storage/kvs/kvs.ts">EdgeComputePaginationMeta</a></code>
- <code><a href="./src/resources/storage/kvs/kvs.ts">KvNamespace</a></code>
- <code><a href="./src/resources/storage/kvs/kvs.ts">KvNamespaceResponseWrapper</a></code>

Methods:

- <code title="get /storage/kvs">client.storage.kvs.<a href="./src/resources/storage/kvs/kvs.ts">list</a>({ ...params }) -> KvNamespacesDefaultFlatPagination</code>
- <code title="post /storage/kvs">client.storage.kvs.<a href="./src/resources/storage/kvs/kvs.ts">create</a>({ ...params }) -> KvNamespaceResponseWrapper</code>
- <code title="delete /storage/kvs/{id}">client.storage.kvs.<a href="./src/resources/storage/kvs/kvs.ts">delete</a>(id) -> KvNamespaceResponseWrapper</code>
- <code title="get /storage/kvs/{id}">client.storage.kvs.<a href="./src/resources/storage/kvs/kvs.ts">retrieve</a>(id) -> KvNamespaceResponseWrapper</code>

### Keys

Types:

- <code><a href="./src/resources/storage/kvs/keys.ts">KeyListResponse</a></code>

Methods:

- <code title="get /storage/kvs/{id}/keys">client.storage.kvs.keys.<a href="./src/resources/storage/kvs/keys.ts">list</a>(id, { ...params }) -> KeyListResponsesCursorFlatPagination</code>
- <code title="delete /storage/kvs/{id}/keys/{key}">client.storage.kvs.keys.<a href="./src/resources/storage/kvs/keys.ts">delete</a>(key, { ...params }) -> void</code>
- <code title="get /storage/kvs/{id}/keys/{key}">client.storage.kvs.keys.<a href="./src/resources/storage/kvs/keys.ts">retrieve</a>(key, { ...params }) -> Response</code>
- <code title="put /storage/kvs/{id}/keys/{key}">client.storage.kvs.keys.<a href="./src/resources/storage/kvs/keys.ts">update</a>(key, body, { ...params }) -> void</code>

## Cloudfs

Types:

- <code><a href="./src/resources/storage/cloudfs/cloudfs.ts">CloudfsFilesystem</a></code>
- <code><a href="./src/resources/storage/cloudfs/cloudfs.ts">CloudfsFilesystemDetail</a></code>
- <code><a href="./src/resources/storage/cloudfs/cloudfs.ts">CloudfsFilesystemDetailResponseWrapper</a></code>
- <code><a href="./src/resources/storage/cloudfs/cloudfs.ts">CloudfsFilesystemResponseWrapper</a></code>
- <code><a href="./src/resources/storage/cloudfs/cloudfs.ts">CloudfsFilesystemStatus</a></code>
- <code><a href="./src/resources/storage/cloudfs/cloudfs.ts">CloudfListResponse</a></code>

Methods:

- <code title="get /storage/cloudfs">client.storage.cloudfs.<a href="./src/resources/storage/cloudfs/cloudfs.ts">list</a>({ ...params }) -> CloudfListResponsesCloudfsCursorPagination</code>
- <code title="post /storage/cloudfs">client.storage.cloudfs.<a href="./src/resources/storage/cloudfs/cloudfs.ts">create</a>({ ...params }) -> CloudfsFilesystemResponseWrapper</code>
- <code title="delete /storage/cloudfs/{id}">client.storage.cloudfs.<a href="./src/resources/storage/cloudfs/cloudfs.ts">delete</a>(id) -> CloudfsFilesystemDetailResponseWrapper</code>
- <code title="get /storage/cloudfs/{id}">client.storage.cloudfs.<a href="./src/resources/storage/cloudfs/cloudfs.ts">retrieve</a>(id) -> CloudfsFilesystemDetailResponseWrapper</code>
- <code title="patch /storage/cloudfs/{id}">client.storage.cloudfs.<a href="./src/resources/storage/cloudfs/cloudfs.ts">update</a>(id, { ...params }) -> CloudfsFilesystemDetailResponseWrapper</code>

### Actions

Methods:

- <code title="post /storage/cloudfs/{id}/actions/rotate-meta-token">client.storage.cloudfs.actions.<a href="./src/resources/storage/cloudfs/actions.ts">rotateMetaToken</a>(id, { ...params }) -> CloudfsFilesystemResponseWrapper</code>

## Sqldbs

Types:

- <code><a href="./src/resources/storage/sqldbs/sqldbs.ts">SqlDatabase</a></code>
- <code><a href="./src/resources/storage/sqldbs/sqldbs.ts">SqlDatabaseResponseWrapper</a></code>

Methods:

- <code title="get /storage/sqldbs">client.storage.sqldbs.<a href="./src/resources/storage/sqldbs/sqldbs.ts">list</a>({ ...params }) -> SqlDatabasesDefaultFlatPagination</code>
- <code title="post /storage/sqldbs">client.storage.sqldbs.<a href="./src/resources/storage/sqldbs/sqldbs.ts">create</a>({ ...params }) -> SqlDatabaseResponseWrapper</code>
- <code title="delete /storage/sqldbs/{id}">client.storage.sqldbs.<a href="./src/resources/storage/sqldbs/sqldbs.ts">delete</a>(id, { ...params }) -> void</code>
- <code title="get /storage/sqldbs/{id}">client.storage.sqldbs.<a href="./src/resources/storage/sqldbs/sqldbs.ts">retrieve</a>(id) -> SqlDatabaseResponseWrapper</code>

### Actions

Types:

- <code><a href="./src/resources/storage/sqldbs/actions.ts">ActionQueryResponse</a></code>

Methods:

- <code title="post /storage/sqldbs/{id}/actions/query">client.storage.sqldbs.actions.<a href="./src/resources/storage/sqldbs/actions.ts">query</a>(id, { ...params }) -> ActionQueryResponse</code>

# SubNumberOrders

Types:

- <code><a href="./src/resources/sub-number-orders.ts">SubNumberOrder</a></code>
- <code><a href="./src/resources/sub-number-orders.ts">SubNumberOrderPhoneNumber</a></code>
- <code><a href="./src/resources/sub-number-orders.ts">SubNumberOrderRegulatoryRequirement</a></code>
- <code><a href="./src/resources/sub-number-orders.ts">SubNumberOrderRetrieveResponse</a></code>
- <code><a href="./src/resources/sub-number-orders.ts">SubNumberOrderUpdateResponse</a></code>
- <code><a href="./src/resources/sub-number-orders.ts">SubNumberOrderListResponse</a></code>
- <code><a href="./src/resources/sub-number-orders.ts">SubNumberOrderCancelResponse</a></code>
- <code><a href="./src/resources/sub-number-orders.ts">SubNumberOrderUpdateRequirementGroupResponse</a></code>

Methods:

- <code title="get /sub_number_orders">client.subNumberOrders.<a href="./src/resources/sub-number-orders.ts">list</a>({ ...params }) -> SubNumberOrderListResponse</code>
- <code title="post /sub_number_orders/{id}/requirement_group">client.subNumberOrders.<a href="./src/resources/sub-number-orders.ts">updateRequirementGroup</a>(id, { ...params }) -> SubNumberOrderUpdateRequirementGroupResponse</code>
- <code title="get /sub_number_orders/{sub_number_order_id}">client.subNumberOrders.<a href="./src/resources/sub-number-orders.ts">retrieve</a>(subNumberOrderID, { ...params }) -> SubNumberOrderRetrieveResponse</code>
- <code title="patch /sub_number_orders/{sub_number_order_id}">client.subNumberOrders.<a href="./src/resources/sub-number-orders.ts">update</a>(subNumberOrderID, { ...params }) -> SubNumberOrderUpdateResponse</code>
- <code title="patch /sub_number_orders/{sub_number_order_id}/cancel">client.subNumberOrders.<a href="./src/resources/sub-number-orders.ts">cancel</a>(subNumberOrderID) -> SubNumberOrderCancelResponse</code>

# SubNumberOrdersReport

Types:

- <code><a href="./src/resources/sub-number-orders-report.ts">SubNumberOrdersReport</a></code>
- <code><a href="./src/resources/sub-number-orders-report.ts">SubNumberOrdersReportCreateResponse</a></code>
- <code><a href="./src/resources/sub-number-orders-report.ts">SubNumberOrdersReportRetrieveResponse</a></code>
- <code><a href="./src/resources/sub-number-orders-report.ts">SubNumberOrdersReportDownloadResponse</a></code>

Methods:

- <code title="post /sub_number_orders_report">client.subNumberOrdersReport.<a href="./src/resources/sub-number-orders-report.ts">create</a>({ ...params }) -> SubNumberOrdersReportCreateResponse</code>
- <code title="get /sub_number_orders_report/{report_id}">client.subNumberOrdersReport.<a href="./src/resources/sub-number-orders-report.ts">retrieve</a>(reportID) -> SubNumberOrdersReportRetrieveResponse</code>
- <code title="get /sub_number_orders_report/{report_id}/download">client.subNumberOrdersReport.<a href="./src/resources/sub-number-orders-report.ts">download</a>(reportID) -> string</code>

# TelephonyCredentials

Types:

- <code><a href="./src/resources/telephony-credentials.ts">TelephonyCredential</a></code>
- <code><a href="./src/resources/telephony-credentials.ts">TokenMaterial</a></code>
- <code><a href="./src/resources/telephony-credentials.ts">TelephonyCredentialCreateResponse</a></code>
- <code><a href="./src/resources/telephony-credentials.ts">TelephonyCredentialRetrieveResponse</a></code>
- <code><a href="./src/resources/telephony-credentials.ts">TelephonyCredentialUpdateResponse</a></code>
- <code><a href="./src/resources/telephony-credentials.ts">TelephonyCredentialDeleteResponse</a></code>
- <code><a href="./src/resources/telephony-credentials.ts">TelephonyCredentialCreateTokenResponse</a></code>
- <code><a href="./src/resources/telephony-credentials.ts">TelephonyCredentialRetrieveTokenMaterialResponse</a></code>

Methods:

- <code title="get /telephony_credentials">client.telephonyCredentials.<a href="./src/resources/telephony-credentials.ts">list</a>({ ...params }) -> TelephonyCredentialsDefaultFlatPagination</code>
- <code title="post /telephony_credentials">client.telephonyCredentials.<a href="./src/resources/telephony-credentials.ts">create</a>({ ...params }) -> TelephonyCredentialCreateResponse</code>
- <code title="delete /telephony_credentials/{id}">client.telephonyCredentials.<a href="./src/resources/telephony-credentials.ts">delete</a>(id) -> TelephonyCredentialDeleteResponse</code>
- <code title="get /telephony_credentials/{id}">client.telephonyCredentials.<a href="./src/resources/telephony-credentials.ts">retrieve</a>(id) -> TelephonyCredentialRetrieveResponse</code>
- <code title="patch /telephony_credentials/{id}">client.telephonyCredentials.<a href="./src/resources/telephony-credentials.ts">update</a>(id, { ...params }) -> TelephonyCredentialUpdateResponse</code>
- <code title="post /telephony_credentials/{id}/token">client.telephonyCredentials.<a href="./src/resources/telephony-credentials.ts">createToken</a>(id, { ...params }) -> string</code>
- <code title="get /telephony_credentials/{id}/token_material">client.telephonyCredentials.<a href="./src/resources/telephony-credentials.ts">retrieveTokenMaterial</a>(id) -> TelephonyCredentialRetrieveTokenMaterialResponse</code>
- <code>client.telephonyCredentials.<a href="./src/resources/telephony-credentials.ts">toJwt</a>(credential, { ...options }) -> string</code>

# Texml

Types:

- <code><a href="./src/resources/texml/texml.ts">TexmlInitiateAICallResponse</a></code>
- <code><a href="./src/resources/texml/texml.ts">TexmlSecretsResponse</a></code>

Methods:

- <code title="post /texml/secrets">client.texml.<a href="./src/resources/texml/texml.ts">secrets</a>({ ...params }) -> TexmlSecretsResponse</code>
- <code title="post /texml/ai_calls/{connection_id}">client.texml.<a href="./src/resources/texml/texml.ts">initiateAICall</a>(connectionID, { ...params }) -> TexmlInitiateAICallResponse</code>

## Calls

Types:

- <code><a href="./src/resources/texml/calls.ts">CallCreateResponse</a></code>

Methods:

- <code title="post /texml/calls/{connection_id}">client.texml.calls.<a href="./src/resources/texml/calls.ts">create</a>(connectionID, { ...params }) -> CallCreateResponse</code>

## Accounts

Types:

- <code><a href="./src/resources/texml/accounts/accounts.ts">TexmlGetCallRecordingResponseBody</a></code>
- <code><a href="./src/resources/texml/accounts/accounts.ts">TexmlRecordingSubresourcesUris</a></code>
- <code><a href="./src/resources/texml/accounts/accounts.ts">AccountRetrieveTranscriptionsJsonResponse</a></code>

Methods:

- <code title="get /texml/Accounts/{account_sid}/Recordings.json">client.texml.accounts.<a href="./src/resources/texml/accounts/accounts.ts">retrieveRecordingsJson</a>(accountSid, { ...params }) -> TexmlGetCallRecordingsResponseBody</code>
- <code title="get /texml/Accounts/{account_sid}/Transcriptions.json">client.texml.accounts.<a href="./src/resources/texml/accounts/accounts.ts">retrieveTranscriptionsJson</a>(accountSid, { ...params }) -> AccountRetrieveTranscriptionsJsonResponse</code>

### Calls

Types:

- <code><a href="./src/resources/texml/accounts/calls/calls.ts">CallResource</a></code>
- <code><a href="./src/resources/texml/accounts/calls/calls.ts">UpdateCall</a></code>
- <code><a href="./src/resources/texml/accounts/calls/calls.ts">CallCallsResponse</a></code>
- <code><a href="./src/resources/texml/accounts/calls/calls.ts">CallRetrieveCallsResponse</a></code>
- <code><a href="./src/resources/texml/accounts/calls/calls.ts">CallSiprecJsonResponse</a></code>
- <code><a href="./src/resources/texml/accounts/calls/calls.ts">CallStreamsJsonResponse</a></code>

Methods:

- <code title="get /texml/Accounts/{account_sid}/Calls">client.texml.accounts.calls.<a href="./src/resources/texml/accounts/calls/calls.ts">retrieveCalls</a>(accountSid, { ...params }) -> CallRetrieveCallsResponse</code>
- <code title="post /texml/Accounts/{account_sid}/Calls">client.texml.accounts.calls.<a href="./src/resources/texml/accounts/calls/calls.ts">calls</a>(accountSid, { ...params }) -> CallCallsResponse</code>
- <code title="get /texml/Accounts/{account_sid}/Calls/{call_sid}">client.texml.accounts.calls.<a href="./src/resources/texml/accounts/calls/calls.ts">retrieve</a>(callSid, { ...params }) -> CallResource</code>
- <code title="post /texml/Accounts/{account_sid}/Calls/{call_sid}">client.texml.accounts.calls.<a href="./src/resources/texml/accounts/calls/calls.ts">update</a>(callSid, { ...params }) -> CallResource</code>
- <code title="post /texml/Accounts/{account_sid}/Calls/{call_sid}/Siprec.json">client.texml.accounts.calls.<a href="./src/resources/texml/accounts/calls/calls.ts">siprecJson</a>(callSid, { ...params }) -> CallSiprecJsonResponse</code>
- <code title="post /texml/Accounts/{account_sid}/Calls/{call_sid}/Streams.json">client.texml.accounts.calls.<a href="./src/resources/texml/accounts/calls/calls.ts">streamsJson</a>(callSid, { ...params }) -> CallStreamsJsonResponse</code>

#### RecordingsJson

Types:

- <code><a href="./src/resources/texml/accounts/calls/recordings-json.ts">RecordingSource</a></code>
- <code><a href="./src/resources/texml/accounts/calls/recordings-json.ts">TexmlCreateCallRecordingResponseBody</a></code>
- <code><a href="./src/resources/texml/accounts/calls/recordings-json.ts">TexmlGetCallRecordingsResponseBody</a></code>
- <code><a href="./src/resources/texml/accounts/calls/recordings-json.ts">TwimlRecordingChannels</a></code>

Methods:

- <code title="get /texml/Accounts/{account_sid}/Calls/{call_sid}/Recordings.json">client.texml.accounts.calls.recordingsJson.<a href="./src/resources/texml/accounts/calls/recordings-json.ts">retrieveRecordingsJson</a>(callSid, { ...params }) -> TexmlGetCallRecordingsResponseBody</code>
- <code title="post /texml/Accounts/{account_sid}/Calls/{call_sid}/Recordings.json">client.texml.accounts.calls.recordingsJson.<a href="./src/resources/texml/accounts/calls/recordings-json.ts">recordingsJson</a>(callSid, { ...params }) -> TexmlCreateCallRecordingResponseBody</code>

#### Recordings

Methods:

- <code title="post /texml/Accounts/{account_sid}/Calls/{call_sid}/Recordings/{recording_sid}.json">client.texml.accounts.calls.recordings.<a href="./src/resources/texml/accounts/calls/recordings.ts">recordingSidJson</a>(recordingSid, { ...params }) -> TexmlCreateCallRecordingResponseBody</code>

#### Siprec

Types:

- <code><a href="./src/resources/texml/accounts/calls/siprec.ts">SiprecSiprecSidJsonResponse</a></code>

Methods:

- <code title="post /texml/Accounts/{account_sid}/Calls/{call_sid}/Siprec/{siprec_sid}.json">client.texml.accounts.calls.siprec.<a href="./src/resources/texml/accounts/calls/siprec.ts">siprecSidJson</a>(siprecSid, { ...params }) -> SiprecSiprecSidJsonResponse</code>

#### Streams

Types:

- <code><a href="./src/resources/texml/accounts/calls/streams.ts">StreamStreamingSidJsonResponse</a></code>

Methods:

- <code title="post /texml/Accounts/{account_sid}/Calls/{call_sid}/Streams/{streaming_sid}.json">client.texml.accounts.calls.streams.<a href="./src/resources/texml/accounts/calls/streams.ts">streamingSidJson</a>(streamingSid, { ...params }) -> StreamStreamingSidJsonResponse</code>

### Conferences

Types:

- <code><a href="./src/resources/texml/accounts/conferences/conferences.ts">ConferenceResource</a></code>
- <code><a href="./src/resources/texml/accounts/conferences/conferences.ts">ConferenceRetrieveConferencesResponse</a></code>
- <code><a href="./src/resources/texml/accounts/conferences/conferences.ts">ConferenceRetrieveRecordingsResponse</a></code>

Methods:

- <code title="get /texml/Accounts/{account_sid}/Conferences">client.texml.accounts.conferences.<a href="./src/resources/texml/accounts/conferences/conferences.ts">retrieveConferences</a>(accountSid, { ...params }) -> ConferenceRetrieveConferencesResponse</code>
- <code title="get /texml/Accounts/{account_sid}/Conferences/{conference_sid}">client.texml.accounts.conferences.<a href="./src/resources/texml/accounts/conferences/conferences.ts">retrieve</a>(conferenceSid, { ...params }) -> ConferenceResource</code>
- <code title="post /texml/Accounts/{account_sid}/Conferences/{conference_sid}">client.texml.accounts.conferences.<a href="./src/resources/texml/accounts/conferences/conferences.ts">update</a>(conferenceSid, { ...params }) -> ConferenceResource</code>
- <code title="get /texml/Accounts/{account_sid}/Conferences/{conference_sid}/Recordings">client.texml.accounts.conferences.<a href="./src/resources/texml/accounts/conferences/conferences.ts">retrieveRecordings</a>(conferenceSid, { ...params }) -> ConferenceRetrieveRecordingsResponse</code>
- <code title="get /texml/Accounts/{account_sid}/Conferences/{conference_sid}/Recordings.json">client.texml.accounts.conferences.<a href="./src/resources/texml/accounts/conferences/conferences.ts">retrieveRecordingsJson</a>(conferenceSid, { ...params }) -> TexmlGetCallRecordingsResponseBody</code>

#### Participants

Types:

- <code><a href="./src/resources/texml/accounts/conferences/participants.ts">ParticipantResource</a></code>
- <code><a href="./src/resources/texml/accounts/conferences/participants.ts">ParticipantParticipantsResponse</a></code>
- <code><a href="./src/resources/texml/accounts/conferences/participants.ts">ParticipantRetrieveParticipantsResponse</a></code>

Methods:

- <code title="get /texml/Accounts/{account_sid}/Conferences/{conference_sid}/Participants">client.texml.accounts.conferences.participants.<a href="./src/resources/texml/accounts/conferences/participants.ts">retrieveParticipants</a>(conferenceSid, { ...params }) -> ParticipantRetrieveParticipantsResponse</code>
- <code title="post /texml/Accounts/{account_sid}/Conferences/{conference_sid}/Participants">client.texml.accounts.conferences.participants.<a href="./src/resources/texml/accounts/conferences/participants.ts">participants</a>(conferenceSid, { ...params }) -> ParticipantParticipantsResponse</code>
- <code title="delete /texml/Accounts/{account_sid}/Conferences/{conference_sid}/Participants/{call_sid_or_participant_label}">client.texml.accounts.conferences.participants.<a href="./src/resources/texml/accounts/conferences/participants.ts">delete</a>(callSidOrParticipantLabel, { ...params }) -> void</code>
- <code title="get /texml/Accounts/{account_sid}/Conferences/{conference_sid}/Participants/{call_sid_or_participant_label}">client.texml.accounts.conferences.participants.<a href="./src/resources/texml/accounts/conferences/participants.ts">retrieve</a>(callSidOrParticipantLabel, { ...params }) -> ParticipantResource</code>
- <code title="post /texml/Accounts/{account_sid}/Conferences/{conference_sid}/Participants/{call_sid_or_participant_label}">client.texml.accounts.conferences.participants.<a href="./src/resources/texml/accounts/conferences/participants.ts">update</a>(callSidOrParticipantLabel, { ...params }) -> ParticipantResource</code>

### Recordings

#### Json

Methods:

- <code title="delete /texml/Accounts/{account_sid}/Recordings/{recording_sid}.json">client.texml.accounts.recordings.json.<a href="./src/resources/texml/accounts/recordings/json.ts">deleteRecordingSidJson</a>(recordingSid, { ...params }) -> void</code>
- <code title="get /texml/Accounts/{account_sid}/Recordings/{recording_sid}.json">client.texml.accounts.recordings.json.<a href="./src/resources/texml/accounts/recordings/json.ts">retrieveRecordingSidJson</a>(recordingSid, { ...params }) -> TexmlGetCallRecordingResponseBody</code>

### Transcriptions

#### Json

Types:

- <code><a href="./src/resources/texml/accounts/transcriptions/json.ts">TexmlRecordingTranscription</a></code>

Methods:

- <code title="delete /texml/Accounts/{account_sid}/Transcriptions/{recording_transcription_sid}.json">client.texml.accounts.transcriptions.json.<a href="./src/resources/texml/accounts/transcriptions/json.ts">deleteRecordingTranscriptionSidJson</a>(recordingTranscriptionSid, { ...params }) -> void</code>
- <code title="get /texml/Accounts/{account_sid}/Transcriptions/{recording_transcription_sid}.json">client.texml.accounts.transcriptions.json.<a href="./src/resources/texml/accounts/transcriptions/json.ts">retrieveRecordingTranscriptionSidJson</a>(recordingTranscriptionSid, { ...params }) -> TexmlRecordingTranscription</code>

### Queues

Types:

- <code><a href="./src/resources/texml/accounts/queues.ts">QueueResource</a></code>

Methods:

- <code title="post /texml/Accounts/{account_sid}/Queues">client.texml.accounts.queues.<a href="./src/resources/texml/accounts/queues.ts">create</a>(accountSid, { ...params }) -> QueueResource</code>
- <code title="delete /texml/Accounts/{account_sid}/Queues/{queue_sid}">client.texml.accounts.queues.<a href="./src/resources/texml/accounts/queues.ts">delete</a>(queueSid, { ...params }) -> void</code>
- <code title="get /texml/Accounts/{account_sid}/Queues/{queue_sid}">client.texml.accounts.queues.<a href="./src/resources/texml/accounts/queues.ts">retrieve</a>(queueSid, { ...params }) -> QueueResource</code>
- <code title="post /texml/Accounts/{account_sid}/Queues/{queue_sid}">client.texml.accounts.queues.<a href="./src/resources/texml/accounts/queues.ts">update</a>(queueSid, { ...params }) -> QueueResource</code>
- <code title="get /texml/Accounts/{account_sid}/Queues">client.texml.accounts.queues.<a href="./src/resources/texml/accounts/queues.ts">list</a>(accountSid, { ...params }) -> QueueResourcesDefaultPaginationForQueues</code>

# TexmlApplications

Types:

- <code><a href="./src/resources/texml-applications.ts">TexmlApplication</a></code>
- <code><a href="./src/resources/texml-applications.ts">TexmlApplicationCreateResponse</a></code>
- <code><a href="./src/resources/texml-applications.ts">TexmlApplicationRetrieveResponse</a></code>
- <code><a href="./src/resources/texml-applications.ts">TexmlApplicationUpdateResponse</a></code>
- <code><a href="./src/resources/texml-applications.ts">TexmlApplicationDeleteResponse</a></code>

Methods:

- <code title="get /texml_applications">client.texmlApplications.<a href="./src/resources/texml-applications.ts">list</a>({ ...params }) -> TexmlApplicationsDefaultFlatPagination</code>
- <code title="post /texml_applications">client.texmlApplications.<a href="./src/resources/texml-applications.ts">create</a>({ ...params }) -> TexmlApplicationCreateResponse</code>
- <code title="delete /texml_applications/{id}">client.texmlApplications.<a href="./src/resources/texml-applications.ts">delete</a>(id) -> TexmlApplicationDeleteResponse</code>
- <code title="get /texml_applications/{id}">client.texmlApplications.<a href="./src/resources/texml-applications.ts">retrieve</a>(id) -> TexmlApplicationRetrieveResponse</code>
- <code title="patch /texml_applications/{id}">client.texmlApplications.<a href="./src/resources/texml-applications.ts">update</a>(id, { ...params }) -> TexmlApplicationUpdateResponse</code>

# TextToSpeech

Types:

- <code><a href="./src/resources/text-to-speech.ts">StreamClientEvent</a></code>
- <code><a href="./src/resources/text-to-speech.ts">StreamServerEvent</a></code>
- <code><a href="./src/resources/text-to-speech.ts">TextToSpeechGenerateSpeechResponse</a></code>
- <code><a href="./src/resources/text-to-speech.ts">TextToSpeechListVoicesResponse</a></code>

Methods:

- <code title="get /text-to-speech/voices">client.textToSpeech.<a href="./src/resources/text-to-speech.ts">listVoices</a>({ ...params }) -> TextToSpeechListVoicesResponse</code>
- <code title="post /text-to-speech/speech">client.textToSpeech.<a href="./src/resources/text-to-speech.ts">generateSpeech</a>({ ...params }) -> TextToSpeechGenerateSpeechResponse</code>
- <code title="get /text-to-speech/speech">client.textToSpeech.<a href="./src/resources/text-to-speech.ts">retrieveSpeech</a>({ ...params }) -> void</code>

# UsageReports

Types:

- <code><a href="./src/resources/usage-reports.ts">UsageReportListResponse</a></code>
- <code><a href="./src/resources/usage-reports.ts">UsageReportGetOptionsResponse</a></code>
- <code><a href="./src/resources/usage-reports.ts">UsageReportRetrieveSummaryResponse</a></code>

Methods:

- <code title="get /usage_reports">client.usageReports.<a href="./src/resources/usage-reports.ts">list</a>({ ...params }) -> UsageReportListResponsesDefaultFlatPagination</code>
- <code title="get /usage_reports/options">client.usageReports.<a href="./src/resources/usage-reports.ts">getOptions</a>({ ...params }) -> UsageReportGetOptionsResponse</code>
- <code title="get /usage_reports/summary">client.usageReports.<a href="./src/resources/usage-reports.ts">retrieveSummary</a>({ ...params }) -> UsageReportRetrieveSummaryResponse</code>

# UserAddresses

Types:

- <code><a href="./src/resources/user-addresses.ts">UserAddress</a></code>
- <code><a href="./src/resources/user-addresses.ts">UserAddressCreateResponse</a></code>
- <code><a href="./src/resources/user-addresses.ts">UserAddressRetrieveResponse</a></code>

Methods:

- <code title="get /user_addresses">client.userAddresses.<a href="./src/resources/user-addresses.ts">list</a>({ ...params }) -> UserAddressesDefaultFlatPagination</code>
- <code title="post /user_addresses">client.userAddresses.<a href="./src/resources/user-addresses.ts">create</a>({ ...params }) -> UserAddressCreateResponse</code>
- <code title="get /user_addresses/{id}">client.userAddresses.<a href="./src/resources/user-addresses.ts">retrieve</a>(id) -> UserAddressRetrieveResponse</code>

# UserTags

Types:

- <code><a href="./src/resources/user-tags.ts">UserTagListResponse</a></code>

Methods:

- <code title="get /user_tags">client.userTags.<a href="./src/resources/user-tags.ts">list</a>({ ...params }) -> UserTagListResponse</code>

# Verifications

Types:

- <code><a href="./src/resources/verifications/verifications.ts">CreateVerificationRequestSMS</a></code>
- <code><a href="./src/resources/verifications/verifications.ts">CreateVerificationResponse</a></code>
- <code><a href="./src/resources/verifications/verifications.ts">Verification</a></code>
- <code><a href="./src/resources/verifications/verifications.ts">VerificationRetrieveResponse</a></code>

Methods:

- <code title="post /verifications/call">client.verifications.<a href="./src/resources/verifications/verifications.ts">triggerCall</a>({ ...params }) -> CreateVerificationResponse</code>
- <code title="post /verifications/flashcall">client.verifications.<a href="./src/resources/verifications/verifications.ts">triggerFlashcall</a>({ ...params }) -> CreateVerificationResponse</code>
- <code title="post /verifications/sms">client.verifications.<a href="./src/resources/verifications/verifications.ts">triggerSMS</a>({ ...params }) -> CreateVerificationResponse</code>
- <code title="get /verifications/{verification_id}">client.verifications.<a href="./src/resources/verifications/verifications.ts">retrieve</a>(verificationID) -> VerificationRetrieveResponse</code>
- <code title="post /verifications/whatsapp">client.verifications.<a href="./src/resources/verifications/verifications.ts">triggerWhatsappVerification</a>({ ...params }) -> CreateVerificationResponse</code>

## ByPhoneNumber

Types:

- <code><a href="./src/resources/verifications/by-phone-number/by-phone-number.ts">VerifyMeta</a></code>
- <code><a href="./src/resources/verifications/by-phone-number/by-phone-number.ts">ByPhoneNumberListResponse</a></code>

Methods:

- <code title="get /verifications/by_phone_number/{phone_number}">client.verifications.byPhoneNumber.<a href="./src/resources/verifications/by-phone-number/by-phone-number.ts">list</a>(phoneNumber) -> ByPhoneNumberListResponse</code>

### Actions

Types:

- <code><a href="./src/resources/verifications/by-phone-number/actions.ts">VerifyVerificationCodeResponse</a></code>

Methods:

- <code title="post /verifications/by_phone_number/{phone_number}/actions/verify">client.verifications.byPhoneNumber.actions.<a href="./src/resources/verifications/by-phone-number/actions.ts">verify</a>(phoneNumber, { ...params }) -> VerifyVerificationCodeResponse</code>

## Actions

Methods:

- <code title="post /verifications/{verification_id}/actions/verify">client.verifications.actions.<a href="./src/resources/verifications/actions.ts">verify</a>(verificationID, { ...params }) -> VerifyVerificationCodeResponse</code>

# VerifiedNumbers

Types:

- <code><a href="./src/resources/verified-numbers/verified-numbers.ts">VerifiedNumber</a></code>
- <code><a href="./src/resources/verified-numbers/verified-numbers.ts">VerifiedNumberDataWrapper</a></code>
- <code><a href="./src/resources/verified-numbers/verified-numbers.ts">VerifiedNumberCreateResponse</a></code>

Methods:

- <code title="get /verified_numbers">client.verifiedNumbers.<a href="./src/resources/verified-numbers/verified-numbers.ts">list</a>({ ...params }) -> VerifiedNumbersDefaultFlatPagination</code>
- <code title="post /verified_numbers">client.verifiedNumbers.<a href="./src/resources/verified-numbers/verified-numbers.ts">create</a>({ ...params }) -> VerifiedNumberCreateResponse</code>
- <code title="delete /verified_numbers/{phone_number}">client.verifiedNumbers.<a href="./src/resources/verified-numbers/verified-numbers.ts">delete</a>(phoneNumber) -> VerifiedNumberDataWrapper</code>
- <code title="get /verified_numbers/{phone_number}">client.verifiedNumbers.<a href="./src/resources/verified-numbers/verified-numbers.ts">retrieve</a>(phoneNumber) -> VerifiedNumberDataWrapper</code>

## Actions

Methods:

- <code title="post /verified_numbers/{phone_number}/actions/verify">client.verifiedNumbers.actions.<a href="./src/resources/verified-numbers/actions.ts">submitVerificationCode</a>(phoneNumber, { ...params }) -> VerifiedNumberDataWrapper</code>

# VerifyProfiles

Types:

- <code><a href="./src/resources/verify-profiles.ts">MessageTemplate</a></code>
- <code><a href="./src/resources/verify-profiles.ts">VerifyProfile</a></code>
- <code><a href="./src/resources/verify-profiles.ts">VerifyProfileData</a></code>
- <code><a href="./src/resources/verify-profiles.ts">VerifyProfileMessageTemplateResponse</a></code>
- <code><a href="./src/resources/verify-profiles.ts">VerifyProfileRetrieveTemplatesResponse</a></code>

Methods:

- <code title="get /verify_profiles">client.verifyProfiles.<a href="./src/resources/verify-profiles.ts">list</a>({ ...params }) -> VerifyProfilesDefaultFlatPagination</code>
- <code title="post /verify_profiles">client.verifyProfiles.<a href="./src/resources/verify-profiles.ts">create</a>({ ...params }) -> VerifyProfileData</code>
- <code title="get /verify_profiles/templates">client.verifyProfiles.<a href="./src/resources/verify-profiles.ts">retrieveTemplates</a>() -> VerifyProfileRetrieveTemplatesResponse</code>
- <code title="delete /verify_profiles/{verify_profile_id}">client.verifyProfiles.<a href="./src/resources/verify-profiles.ts">delete</a>(verifyProfileID) -> VerifyProfileData</code>
- <code title="get /verify_profiles/{verify_profile_id}">client.verifyProfiles.<a href="./src/resources/verify-profiles.ts">retrieve</a>(verifyProfileID) -> VerifyProfileData</code>
- <code title="patch /verify_profiles/{verify_profile_id}">client.verifyProfiles.<a href="./src/resources/verify-profiles.ts">update</a>(verifyProfileID, { ...params }) -> VerifyProfileData</code>
- <code title="post /verify_profiles/templates">client.verifyProfiles.<a href="./src/resources/verify-profiles.ts">createTemplate</a>({ ...params }) -> MessageTemplate</code>
- <code title="patch /verify_profiles/templates/{template_id}">client.verifyProfiles.<a href="./src/resources/verify-profiles.ts">updateTemplate</a>(templateID, { ...params }) -> MessageTemplate</code>

# VirtualCrossConnects

Types:

- <code><a href="./src/resources/virtual-cross-connects.ts">RegionOut</a></code>
- <code><a href="./src/resources/virtual-cross-connects.ts">VirtualCrossConnectCombined</a></code>
- <code><a href="./src/resources/virtual-cross-connects.ts">VirtualCrossConnectCreate</a></code>
- <code><a href="./src/resources/virtual-cross-connects.ts">VirtualCrossConnectPatch</a></code>
- <code><a href="./src/resources/virtual-cross-connects.ts">VirtualCrossConnectCreateResponse</a></code>
- <code><a href="./src/resources/virtual-cross-connects.ts">VirtualCrossConnectRetrieveResponse</a></code>
- <code><a href="./src/resources/virtual-cross-connects.ts">VirtualCrossConnectUpdateResponse</a></code>
- <code><a href="./src/resources/virtual-cross-connects.ts">VirtualCrossConnectDeleteResponse</a></code>

Methods:

- <code title="get /virtual_cross_connects">client.virtualCrossConnects.<a href="./src/resources/virtual-cross-connects.ts">list</a>({ ...params }) -> VirtualCrossConnectCombinedsDefaultFlatPagination</code>
- <code title="post /virtual_cross_connects">client.virtualCrossConnects.<a href="./src/resources/virtual-cross-connects.ts">create</a>({ ...params }) -> VirtualCrossConnectCreateResponse</code>
- <code title="delete /virtual_cross_connects/{id}">client.virtualCrossConnects.<a href="./src/resources/virtual-cross-connects.ts">delete</a>(id) -> VirtualCrossConnectDeleteResponse</code>
- <code title="get /virtual_cross_connects/{id}">client.virtualCrossConnects.<a href="./src/resources/virtual-cross-connects.ts">retrieve</a>(id) -> VirtualCrossConnectRetrieveResponse</code>
- <code title="patch /virtual_cross_connects/{id}">client.virtualCrossConnects.<a href="./src/resources/virtual-cross-connects.ts">update</a>(id, { ...params }) -> VirtualCrossConnectUpdateResponse</code>

# VirtualCrossConnectsCoverage

Types:

- <code><a href="./src/resources/virtual-cross-connects-coverage.ts">VirtualCrossConnectsCoverageListResponse</a></code>

Methods:

- <code title="get /virtual_cross_connects_coverage">client.virtualCrossConnectsCoverage.<a href="./src/resources/virtual-cross-connects-coverage.ts">list</a>({ ...params }) -> VirtualCrossConnectsCoverageListResponsesDefaultFlatPagination</code>

# WebhookDeliveries

Types:

- <code><a href="./src/resources/webhook-deliveries.ts">Attempt</a></code>
- <code><a href="./src/resources/webhook-deliveries.ts">HTTP</a></code>
- <code><a href="./src/resources/webhook-deliveries.ts">WebhookDelivery</a></code>
- <code><a href="./src/resources/webhook-deliveries.ts">WebhookDeliveryRetrieveResponse</a></code>

Methods:

- <code title="get /webhook_deliveries">client.webhookDeliveries.<a href="./src/resources/webhook-deliveries.ts">list</a>({ ...params }) -> WebhookDeliveriesDefaultFlatPagination</code>
- <code title="get /webhook_deliveries/{id}">client.webhookDeliveries.<a href="./src/resources/webhook-deliveries.ts">retrieve</a>(id) -> WebhookDeliveryRetrieveResponse</code>

# WireguardInterfaces

Types:

- <code><a href="./src/resources/wireguard-interfaces.ts">WireguardInterface</a></code>
- <code><a href="./src/resources/wireguard-interfaces.ts">WireguardInterfaceRead</a></code>
- <code><a href="./src/resources/wireguard-interfaces.ts">WireguardInterfaceCreateResponse</a></code>
- <code><a href="./src/resources/wireguard-interfaces.ts">WireguardInterfaceRetrieveResponse</a></code>
- <code><a href="./src/resources/wireguard-interfaces.ts">WireguardInterfaceDeleteResponse</a></code>

Methods:

- <code title="get /wireguard_interfaces">client.wireguardInterfaces.<a href="./src/resources/wireguard-interfaces.ts">list</a>({ ...params }) -> WireguardInterfaceReadsDefaultFlatPagination</code>
- <code title="post /wireguard_interfaces">client.wireguardInterfaces.<a href="./src/resources/wireguard-interfaces.ts">create</a>({ ...params }) -> WireguardInterfaceCreateResponse</code>
- <code title="delete /wireguard_interfaces/{id}">client.wireguardInterfaces.<a href="./src/resources/wireguard-interfaces.ts">delete</a>(id) -> WireguardInterfaceDeleteResponse</code>
- <code title="get /wireguard_interfaces/{id}">client.wireguardInterfaces.<a href="./src/resources/wireguard-interfaces.ts">retrieve</a>(id) -> WireguardInterfaceRetrieveResponse</code>

# WireguardPeers

Types:

- <code><a href="./src/resources/wireguard-peers.ts">NetappsWireguardPeer</a></code>
- <code><a href="./src/resources/wireguard-peers.ts">WireguardPeer</a></code>
- <code><a href="./src/resources/wireguard-peers.ts">WireguardPeerPatch</a></code>
- <code><a href="./src/resources/wireguard-peers.ts">WireguardPeerCreateResponse</a></code>
- <code><a href="./src/resources/wireguard-peers.ts">WireguardPeerRetrieveResponse</a></code>
- <code><a href="./src/resources/wireguard-peers.ts">WireguardPeerUpdateResponse</a></code>
- <code><a href="./src/resources/wireguard-peers.ts">WireguardPeerDeleteResponse</a></code>
- <code><a href="./src/resources/wireguard-peers.ts">WireguardPeerRetrieveConfigResponse</a></code>

Methods:

- <code title="get /wireguard_peers">client.wireguardPeers.<a href="./src/resources/wireguard-peers.ts">list</a>({ ...params }) -> NetappsWireguardPeersDefaultFlatPagination</code>
- <code title="post /wireguard_peers">client.wireguardPeers.<a href="./src/resources/wireguard-peers.ts">create</a>({ ...params }) -> WireguardPeerCreateResponse</code>
- <code title="delete /wireguard_peers/{id}">client.wireguardPeers.<a href="./src/resources/wireguard-peers.ts">delete</a>(id) -> WireguardPeerDeleteResponse</code>
- <code title="get /wireguard_peers/{id}">client.wireguardPeers.<a href="./src/resources/wireguard-peers.ts">retrieve</a>(id) -> WireguardPeerRetrieveResponse</code>
- <code title="patch /wireguard_peers/{id}">client.wireguardPeers.<a href="./src/resources/wireguard-peers.ts">update</a>(id, { ...params }) -> WireguardPeerUpdateResponse</code>
- <code title="get /wireguard_peers/{id}/config">client.wireguardPeers.<a href="./src/resources/wireguard-peers.ts">retrieveConfig</a>(id) -> string</code>

# Wireless

Types:

- <code><a href="./src/resources/wireless/wireless.ts">WirelessRetrieveRegionsResponse</a></code>

Methods:

- <code title="get /wireless/regions">client.wireless.<a href="./src/resources/wireless/wireless.ts">retrieveRegions</a>({ ...params }) -> WirelessRetrieveRegionsResponse</code>

## DetailRecordsReports

Types:

- <code><a href="./src/resources/wireless/detail-records-reports.ts">WdrReport</a></code>
- <code><a href="./src/resources/wireless/detail-records-reports.ts">DetailRecordsReportCreateResponse</a></code>
- <code><a href="./src/resources/wireless/detail-records-reports.ts">DetailRecordsReportRetrieveResponse</a></code>
- <code><a href="./src/resources/wireless/detail-records-reports.ts">DetailRecordsReportListResponse</a></code>
- <code><a href="./src/resources/wireless/detail-records-reports.ts">DetailRecordsReportDeleteResponse</a></code>

Methods:

- <code title="get /wireless/detail_records_reports">client.wireless.detailRecordsReports.<a href="./src/resources/wireless/detail-records-reports.ts">list</a>({ ...params }) -> DetailRecordsReportListResponse</code>
- <code title="post /wireless/detail_records_reports">client.wireless.detailRecordsReports.<a href="./src/resources/wireless/detail-records-reports.ts">create</a>({ ...params }) -> DetailRecordsReportCreateResponse</code>
- <code title="delete /wireless/detail_records_reports/{id}">client.wireless.detailRecordsReports.<a href="./src/resources/wireless/detail-records-reports.ts">delete</a>(id) -> DetailRecordsReportDeleteResponse</code>
- <code title="get /wireless/detail_records_reports/{id}">client.wireless.detailRecordsReports.<a href="./src/resources/wireless/detail-records-reports.ts">retrieve</a>(id) -> DetailRecordsReportRetrieveResponse</code>

# WirelessBlocklistValues

Types:

- <code><a href="./src/resources/wireless-blocklist-values.ts">WirelessBlocklistValueListResponse</a></code>

Methods:

- <code title="get /wireless_blocklist_values">client.wirelessBlocklistValues.<a href="./src/resources/wireless-blocklist-values.ts">list</a>({ ...params }) -> WirelessBlocklistValueListResponse</code>

# WirelessBlocklists

Types:

- <code><a href="./src/resources/wireless-blocklists.ts">WirelessBlocklist</a></code>
- <code><a href="./src/resources/wireless-blocklists.ts">WirelessBlocklistCreateResponse</a></code>
- <code><a href="./src/resources/wireless-blocklists.ts">WirelessBlocklistRetrieveResponse</a></code>
- <code><a href="./src/resources/wireless-blocklists.ts">WirelessBlocklistUpdateResponse</a></code>

Methods:

- <code title="get /wireless_blocklists">client.wirelessBlocklists.<a href="./src/resources/wireless-blocklists.ts">list</a>({ ...params }) -> WirelessBlocklistsDefaultFlatPagination</code>
- <code title="patch /wireless_blocklists/{id}">client.wirelessBlocklists.<a href="./src/resources/wireless-blocklists.ts">update</a>(id, { ...params }) -> WirelessBlocklistUpdateResponse</code>
- <code title="post /wireless_blocklists">client.wirelessBlocklists.<a href="./src/resources/wireless-blocklists.ts">create</a>({ ...params }) -> WirelessBlocklistCreateResponse</code>
- <code title="delete /wireless_blocklists/{id}">client.wirelessBlocklists.<a href="./src/resources/wireless-blocklists.ts">delete</a>(id) -> void</code>
- <code title="get /wireless_blocklists/{id}">client.wirelessBlocklists.<a href="./src/resources/wireless-blocklists.ts">retrieve</a>(id) -> WirelessBlocklistRetrieveResponse</code>

# WellKnown

Types:

- <code><a href="./src/resources/well-known.ts">WellKnownRetrieveAuthorizationServerMetadataResponse</a></code>
- <code><a href="./src/resources/well-known.ts">WellKnownRetrieveProtectedResourceMetadataResponse</a></code>

Methods:

- <code title="get /.well-known/oauth-authorization-server">client.wellKnown.<a href="./src/resources/well-known.ts">retrieveAuthorizationServerMetadata</a>() -> WellKnownRetrieveAuthorizationServerMetadataResponse</code>
- <code title="get /.well-known/oauth-protected-resource">client.wellKnown.<a href="./src/resources/well-known.ts">retrieveProtectedResourceMetadata</a>() -> WellKnownRetrieveProtectedResourceMetadataResponse</code>

# InexplicitNumberOrders

Types:

- <code><a href="./src/resources/inexplicit-number-orders.ts">InexplicitNumberOrderResponse</a></code>
- <code><a href="./src/resources/inexplicit-number-orders.ts">InexplicitNumberOrderCreateResponse</a></code>
- <code><a href="./src/resources/inexplicit-number-orders.ts">InexplicitNumberOrderRetrieveResponse</a></code>

Methods:

- <code title="get /inexplicit_number_orders">client.inexplicitNumberOrders.<a href="./src/resources/inexplicit-number-orders.ts">list</a>({ ...params }) -> InexplicitNumberOrderResponsesDefaultFlatPaginationForInexplicitNumberOrders</code>
- <code title="post /inexplicit_number_orders">client.inexplicitNumberOrders.<a href="./src/resources/inexplicit-number-orders.ts">create</a>({ ...params }) -> InexplicitNumberOrderCreateResponse</code>
- <code title="get /inexplicit_number_orders/{id}">client.inexplicitNumberOrders.<a href="./src/resources/inexplicit-number-orders.ts">retrieve</a>(id) -> InexplicitNumberOrderRetrieveResponse</code>

# MobilePhoneNumbers

Types:

- <code><a href="./src/resources/mobile-phone-numbers/mobile-phone-numbers.ts">MobilePhoneNumber</a></code>
- <code><a href="./src/resources/mobile-phone-numbers/mobile-phone-numbers.ts">MobilePhoneNumberRetrieveResponse</a></code>
- <code><a href="./src/resources/mobile-phone-numbers/mobile-phone-numbers.ts">MobilePhoneNumberUpdateResponse</a></code>

Methods:

- <code title="get /mobile_phone_numbers">client.mobilePhoneNumbers.<a href="./src/resources/mobile-phone-numbers/mobile-phone-numbers.ts">list</a>({ ...params }) -> MobilePhoneNumbersDefaultFlatPagination</code>
- <code title="get /mobile_phone_numbers/{id}">client.mobilePhoneNumbers.<a href="./src/resources/mobile-phone-numbers/mobile-phone-numbers.ts">retrieve</a>(id) -> MobilePhoneNumberRetrieveResponse</code>
- <code title="patch /mobile_phone_numbers/{id}">client.mobilePhoneNumbers.<a href="./src/resources/mobile-phone-numbers/mobile-phone-numbers.ts">update</a>(id, { ...params }) -> MobilePhoneNumberUpdateResponse</code>

## Messaging

Types:

- <code><a href="./src/resources/mobile-phone-numbers/messaging.ts">MobilePhoneNumberWithMessagingSettings</a></code>
- <code><a href="./src/resources/mobile-phone-numbers/messaging.ts">MessagingRetrieveResponse</a></code>

Methods:

- <code title="get /mobile_phone_numbers/messaging">client.mobilePhoneNumbers.messaging.<a href="./src/resources/mobile-phone-numbers/messaging.ts">list</a>({ ...params }) -> MobilePhoneNumberWithMessagingSettingsDefaultFlatPagination</code>
- <code title="get /mobile_phone_numbers/{id}/messaging">client.mobilePhoneNumbers.messaging.<a href="./src/resources/mobile-phone-numbers/messaging.ts">retrieve</a>(id) -> MessagingRetrieveResponse</code>

# MobileVoiceConnections

Types:

- <code><a href="./src/resources/mobile-voice-connections.ts">MobileVoiceConnection</a></code>
- <code><a href="./src/resources/mobile-voice-connections.ts">MobileVoiceConnectionCreateResponse</a></code>
- <code><a href="./src/resources/mobile-voice-connections.ts">MobileVoiceConnectionRetrieveResponse</a></code>
- <code><a href="./src/resources/mobile-voice-connections.ts">MobileVoiceConnectionUpdateResponse</a></code>
- <code><a href="./src/resources/mobile-voice-connections.ts">MobileVoiceConnectionDeleteResponse</a></code>

Methods:

- <code title="get /mobile_voice_connections">client.mobileVoiceConnections.<a href="./src/resources/mobile-voice-connections.ts">list</a>({ ...params }) -> MobileVoiceConnectionsDefaultFlatPagination</code>
- <code title="post /mobile_voice_connections">client.mobileVoiceConnections.<a href="./src/resources/mobile-voice-connections.ts">create</a>({ ...params }) -> MobileVoiceConnectionCreateResponse</code>
- <code title="delete /mobile_voice_connections/{id}">client.mobileVoiceConnections.<a href="./src/resources/mobile-voice-connections.ts">delete</a>(id) -> MobileVoiceConnectionDeleteResponse</code>
- <code title="get /mobile_voice_connections/{id}">client.mobileVoiceConnections.<a href="./src/resources/mobile-voice-connections.ts">retrieve</a>(id) -> MobileVoiceConnectionRetrieveResponse</code>
- <code title="patch /mobile_voice_connections/{id}">client.mobileVoiceConnections.<a href="./src/resources/mobile-voice-connections.ts">update</a>(id, { ...params }) -> MobileVoiceConnectionUpdateResponse</code>

# Messaging10dlc

Types:

- <code><a href="./src/resources/messaging-10dlc/messaging-10dlc.ts">Messaging10dlcGetEnumResponse</a></code>

Methods:

- <code title="get /10dlc/enum/{endpoint}">client.messaging10dlc.<a href="./src/resources/messaging-10dlc/messaging-10dlc.ts">getEnum</a>(endpoint) -> Messaging10dlcGetEnumResponse</code>

## Brand

Types:

- <code><a href="./src/resources/messaging-10dlc/brand/brand.ts">AltBusinessIDType</a></code>
- <code><a href="./src/resources/messaging-10dlc/brand/brand.ts">BrandIdentityStatus</a></code>
- <code><a href="./src/resources/messaging-10dlc/brand/brand.ts">BrandOptionalAttributes</a></code>
- <code><a href="./src/resources/messaging-10dlc/brand/brand.ts">BrandSMSOtpStatus</a></code>
- <code><a href="./src/resources/messaging-10dlc/brand/brand.ts">EntityType</a></code>
- <code><a href="./src/resources/messaging-10dlc/brand/brand.ts">StockExchange</a></code>
- <code><a href="./src/resources/messaging-10dlc/brand/brand.ts">TelnyxBrand</a></code>
- <code><a href="./src/resources/messaging-10dlc/brand/brand.ts">Vertical</a></code>
- <code><a href="./src/resources/messaging-10dlc/brand/brand.ts">BrandRetrieveResponse</a></code>
- <code><a href="./src/resources/messaging-10dlc/brand/brand.ts">BrandListResponse</a></code>
- <code><a href="./src/resources/messaging-10dlc/brand/brand.ts">BrandGetFeedbackResponse</a></code>
- <code><a href="./src/resources/messaging-10dlc/brand/brand.ts">BrandTriggerSMSOtpResponse</a></code>

Methods:

- <code title="get /10dlc/brand">client.messaging10dlc.brand.<a href="./src/resources/messaging-10dlc/brand/brand.ts">list</a>({ ...params }) -> BrandListResponsesPerPagePaginationV2</code>
- <code title="post /10dlc/brand">client.messaging10dlc.brand.<a href="./src/resources/messaging-10dlc/brand/brand.ts">create</a>({ ...params }) -> TelnyxBrand</code>
- <code title="get /10dlc/brand/feedback/{brandId}">client.messaging10dlc.brand.<a href="./src/resources/messaging-10dlc/brand/brand.ts">getFeedback</a>(brandID) -> BrandGetFeedbackResponse</code>
- <code title="delete /10dlc/brand/{brandId}">client.messaging10dlc.brand.<a href="./src/resources/messaging-10dlc/brand/brand.ts">delete</a>(brandID) -> void</code>
- <code title="get /10dlc/brand/{brandId}">client.messaging10dlc.brand.<a href="./src/resources/messaging-10dlc/brand/brand.ts">retrieve</a>(brandID) -> BrandRetrieveResponse</code>
- <code title="put /10dlc/brand/{brandId}">client.messaging10dlc.brand.<a href="./src/resources/messaging-10dlc/brand/brand.ts">update</a>(brandID, { ...params }) -> TelnyxBrand</code>
- <code title="put /10dlc/brand/{brandId}/revet">client.messaging10dlc.brand.<a href="./src/resources/messaging-10dlc/brand/brand.ts">revet</a>(brandID) -> TelnyxBrand</code>
- <code title="get /10dlc/brand/{brandId}/smsOtp">client.messaging10dlc.brand.<a href="./src/resources/messaging-10dlc/brand/brand.ts">retrieveSMSOtpStatus</a>(brandID) -> BrandSMSOtpStatus</code>
- <code title="post /10dlc/brand/{brandId}/smsOtp">client.messaging10dlc.brand.<a href="./src/resources/messaging-10dlc/brand/brand.ts">triggerSMSOtp</a>(brandID, { ...params }) -> BrandTriggerSMSOtpResponse</code>
- <code title="put /10dlc/brand/{brandId}/smsOtp">client.messaging10dlc.brand.<a href="./src/resources/messaging-10dlc/brand/brand.ts">verifySMSOtp</a>(brandID, { ...params }) -> void</code>
- <code title="get /10dlc/brand/smsOtp/{referenceId}">client.messaging10dlc.brand.<a href="./src/resources/messaging-10dlc/brand/brand.ts">getSMSOtpByReference</a>(referenceID, { ...params }) -> BrandSMSOtpStatus</code>

### ExternalVetting

Types:

- <code><a href="./src/resources/messaging-10dlc/brand/external-vetting.ts">ExternalVetting</a></code>
- <code><a href="./src/resources/messaging-10dlc/brand/external-vetting.ts">ExternalVettingListResponse</a></code>

Methods:

- <code title="get /10dlc/brand/{brandId}/externalVetting">client.messaging10dlc.brand.externalVetting.<a href="./src/resources/messaging-10dlc/brand/external-vetting.ts">list</a>(brandID, { ...params }) -> ExternalVettingListResponse</code>
- <code title="post /10dlc/brand/{brandId}/externalVetting">client.messaging10dlc.brand.externalVetting.<a href="./src/resources/messaging-10dlc/brand/external-vetting.ts">order</a>(brandID, { ...params }) -> ExternalVetting</code>
- <code title="put /10dlc/brand/{brandId}/externalVetting">client.messaging10dlc.brand.externalVetting.<a href="./src/resources/messaging-10dlc/brand/external-vetting.ts">imports</a>(brandID, { ...params }) -> ExternalVetting</code>

## Campaign

Types:

- <code><a href="./src/resources/messaging-10dlc/campaign/campaign.ts">CampaignSharingStatus</a></code>
- <code><a href="./src/resources/messaging-10dlc/campaign/campaign.ts">TelnyxCampaignCsp</a></code>
- <code><a href="./src/resources/messaging-10dlc/campaign/campaign.ts">CampaignListResponse</a></code>
- <code><a href="./src/resources/messaging-10dlc/campaign/campaign.ts">CampaignAcceptSharingResponse</a></code>
- <code><a href="./src/resources/messaging-10dlc/campaign/campaign.ts">CampaignDeactivateResponse</a></code>
- <code><a href="./src/resources/messaging-10dlc/campaign/campaign.ts">CampaignGetMnoMetadataResponse</a></code>
- <code><a href="./src/resources/messaging-10dlc/campaign/campaign.ts">CampaignGetOperationStatusResponse</a></code>
- <code><a href="./src/resources/messaging-10dlc/campaign/campaign.ts">CampaignGetSharingStatusResponse</a></code>
- <code><a href="./src/resources/messaging-10dlc/campaign/campaign.ts">CampaignSubmitAppealResponse</a></code>

Methods:

- <code title="get /10dlc/campaign">client.messaging10dlc.campaign.<a href="./src/resources/messaging-10dlc/campaign/campaign.ts">list</a>({ ...params }) -> CampaignListResponsesPerPagePaginationV2</code>
- <code title="post /10dlc/campaign/acceptSharing/{campaignId}">client.messaging10dlc.campaign.<a href="./src/resources/messaging-10dlc/campaign/campaign.ts">acceptSharing</a>(campaignID) -> CampaignAcceptSharingResponse</code>
- <code title="delete /10dlc/campaign/{campaignId}">client.messaging10dlc.campaign.<a href="./src/resources/messaging-10dlc/campaign/campaign.ts">deactivate</a>(campaignID) -> CampaignDeactivateResponse</code>
- <code title="get /10dlc/campaign/{campaignId}">client.messaging10dlc.campaign.<a href="./src/resources/messaging-10dlc/campaign/campaign.ts">retrieve</a>(campaignID) -> TelnyxCampaignCsp</code>
- <code title="put /10dlc/campaign/{campaignId}">client.messaging10dlc.campaign.<a href="./src/resources/messaging-10dlc/campaign/campaign.ts">update</a>(campaignID, { ...params }) -> TelnyxCampaignCsp</code>
- <code title="post /10dlc/campaign/{campaignId}/appeal">client.messaging10dlc.campaign.<a href="./src/resources/messaging-10dlc/campaign/campaign.ts">submitAppeal</a>(campaignID, { ...params }) -> CampaignSubmitAppealResponse</code>
- <code title="get /10dlc/campaign/{campaignId}/mnoMetadata">client.messaging10dlc.campaign.<a href="./src/resources/messaging-10dlc/campaign/campaign.ts">getMnoMetadata</a>(campaignID) -> CampaignGetMnoMetadataResponse</code>
- <code title="get /10dlc/campaign/{campaignId}/operationStatus">client.messaging10dlc.campaign.<a href="./src/resources/messaging-10dlc/campaign/campaign.ts">getOperationStatus</a>(campaignID) -> CampaignGetOperationStatusResponse</code>
- <code title="get /10dlc/campaign/{campaignId}/sharing">client.messaging10dlc.campaign.<a href="./src/resources/messaging-10dlc/campaign/campaign.ts">getSharingStatus</a>(campaignID) -> CampaignGetSharingStatusResponse</code>

### Usecase

Types:

- <code><a href="./src/resources/messaging-10dlc/campaign/usecase.ts">UsecaseGetCostResponse</a></code>

Methods:

- <code title="get /10dlc/campaign/usecase/cost">client.messaging10dlc.campaign.usecase.<a href="./src/resources/messaging-10dlc/campaign/usecase.ts">getCost</a>({ ...params }) -> UsecaseGetCostResponse</code>

### Osr

Types:

- <code><a href="./src/resources/messaging-10dlc/campaign/osr.ts">OsrGetAttributesResponse</a></code>

Methods:

- <code title="get /10dlc/campaign/{campaignId}/osr/attributes">client.messaging10dlc.campaign.osr.<a href="./src/resources/messaging-10dlc/campaign/osr.ts">getAttributes</a>(campaignID) -> OsrGetAttributesResponse</code>

## CampaignBuilder

Methods:

- <code title="post /10dlc/campaignBuilder">client.messaging10dlc.campaignBuilder.<a href="./src/resources/messaging-10dlc/campaign-builder/campaign-builder.ts">submit</a>({ ...params }) -> TelnyxCampaignCsp</code>

### Brand

Types:

- <code><a href="./src/resources/messaging-10dlc/campaign-builder/brand.ts">BrandQualifyByUsecaseResponse</a></code>

Methods:

- <code title="get /10dlc/campaignBuilder/brand/{brandId}/usecase/{usecase}">client.messaging10dlc.campaignBuilder.brand.<a href="./src/resources/messaging-10dlc/campaign-builder/brand.ts">qualifyByUsecase</a>(usecase, { ...params }) -> BrandQualifyByUsecaseResponse</code>

## PartnerCampaigns

Types:

- <code><a href="./src/resources/messaging-10dlc/partner-campaigns.ts">TelnyxDownstreamCampaign</a></code>
- <code><a href="./src/resources/messaging-10dlc/partner-campaigns.ts">PartnerCampaignListSharedByMeResponse</a></code>
- <code><a href="./src/resources/messaging-10dlc/partner-campaigns.ts">PartnerCampaignRetrieveSharingStatusResponse</a></code>

Methods:

- <code title="get /10dlc/partnerCampaign/sharedByMe">client.messaging10dlc.partnerCampaigns.<a href="./src/resources/messaging-10dlc/partner-campaigns.ts">listSharedByMe</a>({ ...params }) -> PartnerCampaignListSharedByMeResponsesPerPagePaginationV2</code>
- <code title="get /10dlc/partnerCampaign/{campaignId}/sharing">client.messaging10dlc.partnerCampaigns.<a href="./src/resources/messaging-10dlc/partner-campaigns.ts">retrieveSharingStatus</a>(campaignID) -> PartnerCampaignRetrieveSharingStatusResponse</code>
- <code title="get /10dlc/partner_campaigns">client.messaging10dlc.partnerCampaigns.<a href="./src/resources/messaging-10dlc/partner-campaigns.ts">list</a>({ ...params }) -> TelnyxDownstreamCampaignsPerPagePaginationV2</code>
- <code title="get /10dlc/partner_campaigns/{campaignId}">client.messaging10dlc.partnerCampaigns.<a href="./src/resources/messaging-10dlc/partner-campaigns.ts">retrieve</a>(campaignID) -> TelnyxDownstreamCampaign</code>
- <code title="patch /10dlc/partner_campaigns/{campaignId}">client.messaging10dlc.partnerCampaigns.<a href="./src/resources/messaging-10dlc/partner-campaigns.ts">update</a>(campaignID, { ...params }) -> TelnyxDownstreamCampaign</code>

## PhoneNumberCampaigns

Types:

- <code><a href="./src/resources/messaging-10dlc/phone-number-campaigns.ts">PhoneNumberCampaign</a></code>
- <code><a href="./src/resources/messaging-10dlc/phone-number-campaigns.ts">PhoneNumberCampaignCreate</a></code>

Methods:

- <code title="get /10dlc/phone_number_campaigns">client.messaging10dlc.phoneNumberCampaigns.<a href="./src/resources/messaging-10dlc/phone-number-campaigns.ts">list</a>({ ...params }) -> PhoneNumberCampaignsPerPagePaginationV2</code>
- <code title="post /10dlc/phone_number_campaigns">client.messaging10dlc.phoneNumberCampaigns.<a href="./src/resources/messaging-10dlc/phone-number-campaigns.ts">create</a>({ ...params }) -> PhoneNumberCampaign</code>
- <code title="delete /10dlc/phone_number_campaigns/{phoneNumber}">client.messaging10dlc.phoneNumberCampaigns.<a href="./src/resources/messaging-10dlc/phone-number-campaigns.ts">delete</a>(phoneNumber) -> PhoneNumberCampaign</code>
- <code title="get /10dlc/phone_number_campaigns/{phoneNumber}">client.messaging10dlc.phoneNumberCampaigns.<a href="./src/resources/messaging-10dlc/phone-number-campaigns.ts">retrieve</a>(phoneNumber) -> PhoneNumberCampaign</code>
- <code title="put /10dlc/phone_number_campaigns/{phoneNumber}">client.messaging10dlc.phoneNumberCampaigns.<a href="./src/resources/messaging-10dlc/phone-number-campaigns.ts">update</a>(campaignPhoneNumber, { ...params }) -> PhoneNumberCampaign</code>

## PhoneNumberAssignmentByProfile

Types:

- <code><a href="./src/resources/messaging-10dlc/phone-number-assignment-by-profile.ts">ProfileAssignmentPhoneNumbers</a></code>
- <code><a href="./src/resources/messaging-10dlc/phone-number-assignment-by-profile.ts">TaskStatus</a></code>
- <code><a href="./src/resources/messaging-10dlc/phone-number-assignment-by-profile.ts">PhoneNumberAssignmentByProfileAssignResponse</a></code>
- <code><a href="./src/resources/messaging-10dlc/phone-number-assignment-by-profile.ts">PhoneNumberAssignmentByProfileListPhoneNumberStatusResponse</a></code>
- <code><a href="./src/resources/messaging-10dlc/phone-number-assignment-by-profile.ts">PhoneNumberAssignmentByProfileRetrievePhoneNumberStatusResponse</a></code>
- <code><a href="./src/resources/messaging-10dlc/phone-number-assignment-by-profile.ts">PhoneNumberAssignmentByProfileRetrieveStatusResponse</a></code>

Methods:

- <code title="post /10dlc/phoneNumberAssignmentByProfile">client.messaging10dlc.phoneNumberAssignmentByProfile.<a href="./src/resources/messaging-10dlc/phone-number-assignment-by-profile.ts">assign</a>({ ...params }) -> PhoneNumberAssignmentByProfileAssignResponse</code>
- <code title="get /10dlc/phoneNumberAssignmentByProfile/{taskId}">client.messaging10dlc.phoneNumberAssignmentByProfile.<a href="./src/resources/messaging-10dlc/phone-number-assignment-by-profile.ts">retrieveStatus</a>(taskID) -> PhoneNumberAssignmentByProfileRetrieveStatusResponse</code>
- <code title="get /10dlc/phoneNumberAssignmentByProfile/{taskId}/phoneNumbers">client.messaging10dlc.phoneNumberAssignmentByProfile.<a href="./src/resources/messaging-10dlc/phone-number-assignment-by-profile.ts">retrievePhoneNumberStatus</a>(taskID, { ...params }) -> PhoneNumberAssignmentByProfileRetrievePhoneNumberStatusResponse</code>
- <code title="get /10dlc/phoneNumberAssignmentByProfile/{taskId}/phoneNumbers">client.messaging10dlc.phoneNumberAssignmentByProfile.<a href="./src/resources/messaging-10dlc/phone-number-assignment-by-profile.ts">listPhoneNumberStatus</a>(taskID, { ...params }) -> PhoneNumberAssignmentByProfileListPhoneNumberStatusResponse</code>

# Organizations

## Users

Types:

- <code><a href="./src/resources/organizations/users/users.ts">OrganizationUser</a></code>
- <code><a href="./src/resources/organizations/users/users.ts">UserGroupReference</a></code>
- <code><a href="./src/resources/organizations/users/users.ts">UserRetrieveResponse</a></code>
- <code><a href="./src/resources/organizations/users/users.ts">UserGetGroupsReportResponse</a></code>

Methods:

- <code title="get /organizations/users">client.organizations.users.<a href="./src/resources/organizations/users/users.ts">list</a>({ ...params }) -> OrganizationUsersDefaultFlatPagination</code>
- <code title="get /organizations/users/users_groups_report">client.organizations.users.<a href="./src/resources/organizations/users/users.ts">getGroupsReport</a>({ ...params }) -> UserGetGroupsReportResponse</code>
- <code title="get /organizations/users/{id}">client.organizations.users.<a href="./src/resources/organizations/users/users.ts">retrieve</a>(id, { ...params }) -> UserRetrieveResponse</code>

### Actions

Types:

- <code><a href="./src/resources/organizations/users/actions.ts">ActionRemoveResponse</a></code>

Methods:

- <code title="post /organizations/users/{id}/actions/remove">client.organizations.users.actions.<a href="./src/resources/organizations/users/actions.ts">remove</a>(id) -> ActionRemoveResponse</code>

# AlphanumericSenderIDs

Types:

- <code><a href="./src/resources/alphanumeric-sender-ids.ts">AlphanumericSenderID</a></code>
- <code><a href="./src/resources/alphanumeric-sender-ids.ts">MessagingPaginationMeta0b38e7044b</a></code>
- <code><a href="./src/resources/alphanumeric-sender-ids.ts">AlphanumericSenderIDCreateResponse</a></code>
- <code><a href="./src/resources/alphanumeric-sender-ids.ts">AlphanumericSenderIDRetrieveResponse</a></code>
- <code><a href="./src/resources/alphanumeric-sender-ids.ts">AlphanumericSenderIDDeleteResponse</a></code>

Methods:

- <code title="get /alphanumeric_sender_ids">client.alphanumericSenderIDs.<a href="./src/resources/alphanumeric-sender-ids.ts">list</a>({ ...params }) -> AlphanumericSenderIDsDefaultFlatPagination</code>
- <code title="post /alphanumeric_sender_ids">client.alphanumericSenderIDs.<a href="./src/resources/alphanumeric-sender-ids.ts">create</a>({ ...params }) -> AlphanumericSenderIDCreateResponse</code>
- <code title="delete /alphanumeric_sender_ids/{id}">client.alphanumericSenderIDs.<a href="./src/resources/alphanumeric-sender-ids.ts">delete</a>(id) -> AlphanumericSenderIDDeleteResponse</code>
- <code title="get /alphanumeric_sender_ids/{id}">client.alphanumericSenderIDs.<a href="./src/resources/alphanumeric-sender-ids.ts">retrieve</a>(id) -> AlphanumericSenderIDRetrieveResponse</code>

# MessagingProfileMetrics

Types:

- <code><a href="./src/resources/messaging-profile-metrics.ts">MessagingMetricsTimeFrame</a></code>
- <code><a href="./src/resources/messaging-profile-metrics.ts">MessagingProfileMetricListResponse</a></code>

Methods:

- <code title="get /messaging_profile_metrics">client.messagingProfileMetrics.<a href="./src/resources/messaging-profile-metrics.ts">list</a>({ ...params }) -> MessagingProfileMetricListResponse</code>

# SessionAnalysis

Types:

- <code><a href="./src/resources/session-analysis/session-analysis.ts">EventNode</a></code>
- <code><a href="./src/resources/session-analysis/session-analysis.ts">SessionAnalysisRetrieveResponse</a></code>

Methods:

- <code title="get /session_analysis/{record_type}/{event_id}">client.sessionAnalysis.<a href="./src/resources/session-analysis/session-analysis.ts">retrieve</a>(eventID, { ...params }) -> SessionAnalysisRetrieveResponse</code>

## Metadata

Types:

- <code><a href="./src/resources/session-analysis/metadata.ts">ChildRelationshipInfo</a></code>
- <code><a href="./src/resources/session-analysis/metadata.ts">MetadataFieldMapping</a></code>
- <code><a href="./src/resources/session-analysis/metadata.ts">ParentRelationshipInfo</a></code>
- <code><a href="./src/resources/session-analysis/metadata.ts">MetadataRetrieveResponse</a></code>
- <code><a href="./src/resources/session-analysis/metadata.ts">MetadataRetrieveRecordTypeResponse</a></code>

Methods:

- <code title="get /session_analysis/metadata">client.sessionAnalysis.metadata.<a href="./src/resources/session-analysis/metadata.ts">retrieve</a>() -> MetadataRetrieveResponse</code>
- <code title="get /session_analysis/metadata/{record_type}">client.sessionAnalysis.metadata.<a href="./src/resources/session-analysis/metadata.ts">retrieveRecordType</a>(recordType) -> MetadataRetrieveRecordTypeResponse</code>

# Whatsapp

## BusinessAccounts

Types:

- <code><a href="./src/resources/whatsapp/business-accounts/business-accounts.ts">BusinessAccountRetrieveResponse</a></code>
- <code><a href="./src/resources/whatsapp/business-accounts/business-accounts.ts">BusinessAccountListResponse</a></code>

Methods:

- <code title="get /whatsapp/business_accounts">client.whatsapp.businessAccounts.<a href="./src/resources/whatsapp/business-accounts/business-accounts.ts">list</a>({ ...params }) -> BusinessAccountListResponsesDefaultFlatPagination</code>
- <code title="delete /whatsapp/business_accounts/{id}">client.whatsapp.businessAccounts.<a href="./src/resources/whatsapp/business-accounts/business-accounts.ts">delete</a>(id) -> void</code>
- <code title="get /whatsapp/business_accounts/{id}">client.whatsapp.businessAccounts.<a href="./src/resources/whatsapp/business-accounts/business-accounts.ts">retrieve</a>(id) -> BusinessAccountRetrieveResponse</code>

### PhoneNumbers

Methods:

- <code title="get /whatsapp/business_accounts/{id}/phone_numbers">client.whatsapp.businessAccounts.phoneNumbers.<a href="./src/resources/whatsapp/business-accounts/phone-numbers.ts">list</a>(id, { ...params }) -> WhatsappPhoneResponsesDefaultFlatPagination</code>
- <code title="post /whatsapp/business_accounts/{id}/phone_numbers">client.whatsapp.businessAccounts.phoneNumbers.<a href="./src/resources/whatsapp/business-accounts/phone-numbers.ts">initializeVerification</a>(id, { ...params }) -> void</code>

### Settings

Types:

- <code><a href="./src/resources/whatsapp/business-accounts/settings.ts">WabaSettings</a></code>
- <code><a href="./src/resources/whatsapp/business-accounts/settings.ts">SettingRetrieveResponse</a></code>
- <code><a href="./src/resources/whatsapp/business-accounts/settings.ts">SettingUpdateResponse</a></code>

Methods:

- <code title="get /whatsapp/business_accounts/{id}/settings">client.whatsapp.businessAccounts.settings.<a href="./src/resources/whatsapp/business-accounts/settings.ts">retrieve</a>(id) -> SettingRetrieveResponse</code>
- <code title="patch /whatsapp/business_accounts/{id}/settings">client.whatsapp.businessAccounts.settings.<a href="./src/resources/whatsapp/business-accounts/settings.ts">update</a>(id, { ...params }) -> SettingUpdateResponse</code>

## Templates

Types:

- <code><a href="./src/resources/whatsapp/templates.ts">WhatsappTemplateBodyComponent</a></code>
- <code><a href="./src/resources/whatsapp/templates.ts">WhatsappTemplateButtonsComponent</a></code>
- <code><a href="./src/resources/whatsapp/templates.ts">WhatsappTemplateCarouselComponent</a></code>
- <code><a href="./src/resources/whatsapp/templates.ts">WhatsappTemplateFooterComponent</a></code>
- <code><a href="./src/resources/whatsapp/templates.ts">WhatsappTemplateHeaderComponent</a></code>
- <code><a href="./src/resources/whatsapp/templates.ts">TemplateCreateResponse</a></code>

Methods:

- <code title="get /whatsapp/message_templates">client.whatsapp.templates.<a href="./src/resources/whatsapp/templates.ts">list</a>({ ...params }) -> WhatsappTemplateDataDefaultFlatPagination</code>
- <code title="post /whatsapp/message_templates">client.whatsapp.templates.<a href="./src/resources/whatsapp/templates.ts">create</a>({ ...params }) -> TemplateCreateResponse</code>

## PhoneNumbers

Types:

- <code><a href="./src/resources/whatsapp/phone-numbers/phone-numbers.ts">WhatsappPhoneResponse</a></code>
- <code><a href="./src/resources/whatsapp/phone-numbers/phone-numbers.ts">PhoneNumberGetResponse</a></code>
- <code><a href="./src/resources/whatsapp/phone-numbers/phone-numbers.ts">PhoneNumberRetrieveConversationWindowResponse</a></code>
- <code><a href="./src/resources/whatsapp/phone-numbers/phone-numbers.ts">PhoneNumberRetrievePhoneNumberResponse</a></code>

Methods:

- <code title="get /whatsapp/phone_numbers">client.whatsapp.phoneNumbers.<a href="./src/resources/whatsapp/phone-numbers/phone-numbers.ts">list</a>({ ...params }) -> WhatsappPhoneResponsesDefaultFlatPagination</code>
- <code title="delete /whatsapp/phone_numbers/{phone_number}">client.whatsapp.phoneNumbers.<a href="./src/resources/whatsapp/phone-numbers/phone-numbers.ts">delete</a>(phoneNumber) -> void</code>
- <code title="post /whatsapp/phone_numbers/{phone_number}/resend_verification">client.whatsapp.phoneNumbers.<a href="./src/resources/whatsapp/phone-numbers/phone-numbers.ts">resendVerification</a>(phoneNumber, { ...params }) -> void</code>
- <code title="post /whatsapp/phone_numbers/{phone_number}/verify">client.whatsapp.phoneNumbers.<a href="./src/resources/whatsapp/phone-numbers/phone-numbers.ts">verify</a>(phoneNumber, { ...params }) -> void</code>
- <code title="get /whatsapp/phone_numbers/{phone_number}/conversation_window">client.whatsapp.phoneNumbers.<a href="./src/resources/whatsapp/phone-numbers/phone-numbers.ts">retrieveConversationWindow</a>(phoneNumber, { ...params }) -> PhoneNumberRetrieveConversationWindowResponse</code>
- <code title="get /whatsapp/phone_numbers">client.whatsapp.phoneNumbers.<a href="./src/resources/whatsapp/phone-numbers/phone-numbers.ts">get</a>({ ...params }) -> PhoneNumberGetResponse</code>
- <code title="get /whatsapp/phone_numbers/{phone_number}">client.whatsapp.phoneNumbers.<a href="./src/resources/whatsapp/phone-numbers/phone-numbers.ts">retrievePhoneNumber</a>(phoneNumber) -> PhoneNumberRetrievePhoneNumberResponse</code>

### CallingSettings

Types:

- <code><a href="./src/resources/whatsapp/phone-numbers/calling-settings.ts">WhatsappCallingSettingsData</a></code>
- <code><a href="./src/resources/whatsapp/phone-numbers/calling-settings.ts">CallingSettingRetrieveResponse</a></code>
- <code><a href="./src/resources/whatsapp/phone-numbers/calling-settings.ts">CallingSettingUpdateResponse</a></code>

Methods:

- <code title="get /whatsapp/phone_numbers/{phone_number}/calling_settings">client.whatsapp.phoneNumbers.callingSettings.<a href="./src/resources/whatsapp/phone-numbers/calling-settings.ts">retrieve</a>(phoneNumber) -> CallingSettingRetrieveResponse</code>
- <code title="patch /whatsapp/phone_numbers/{phone_number}/calling_settings">client.whatsapp.phoneNumbers.callingSettings.<a href="./src/resources/whatsapp/phone-numbers/calling-settings.ts">update</a>(phoneNumber, { ...params }) -> CallingSettingUpdateResponse</code>

### Profile

Types:

- <code><a href="./src/resources/whatsapp/phone-numbers/profile/profile.ts">WhatsappProfileData</a></code>
- <code><a href="./src/resources/whatsapp/phone-numbers/profile/profile.ts">ProfileRetrieveResponse</a></code>
- <code><a href="./src/resources/whatsapp/phone-numbers/profile/profile.ts">ProfileUpdateResponse</a></code>

Methods:

- <code title="get /whatsapp/phone_numbers/{phone_number}/profile">client.whatsapp.phoneNumbers.profile.<a href="./src/resources/whatsapp/phone-numbers/profile/profile.ts">retrieve</a>(phoneNumber) -> ProfileRetrieveResponse</code>
- <code title="patch /whatsapp/phone_numbers/{phone_number}/profile">client.whatsapp.phoneNumbers.profile.<a href="./src/resources/whatsapp/phone-numbers/profile/profile.ts">update</a>(phoneNumber, { ...params }) -> ProfileUpdateResponse</code>

#### Photo

Types:

- <code><a href="./src/resources/whatsapp/phone-numbers/profile/photo.ts">PhotoRetrieveResponse</a></code>
- <code><a href="./src/resources/whatsapp/phone-numbers/profile/photo.ts">PhotoUploadResponse</a></code>

Methods:

- <code title="delete /whatsapp/phone_numbers/{phone_number}/profile/photo">client.whatsapp.phoneNumbers.profile.photo.<a href="./src/resources/whatsapp/phone-numbers/profile/photo.ts">delete</a>(phoneNumber) -> void</code>
- <code title="post /whatsapp/phone_numbers/{phone_number}/profile/photo">client.whatsapp.phoneNumbers.profile.photo.<a href="./src/resources/whatsapp/phone-numbers/profile/photo.ts">upload</a>(phoneNumber, { ...params }) -> PhotoUploadResponse</code>
- <code title="get /whatsapp/phone_numbers/{phone_number}/profile/photo">client.whatsapp.phoneNumbers.profile.photo.<a href="./src/resources/whatsapp/phone-numbers/profile/photo.ts">retrieve</a>(phoneNumber) -> PhotoRetrieveResponse</code>

### ConversationalComponents

Types:

- <code><a href="./src/resources/whatsapp/phone-numbers/conversational-components.ts">WhatsappConversationalComponent</a></code>
- <code><a href="./src/resources/whatsapp/phone-numbers/conversational-components.ts">ConversationalComponentListResponse</a></code>
- <code><a href="./src/resources/whatsapp/phone-numbers/conversational-components.ts">ConversationalComponentPatchAllResponse</a></code>

Methods:

- <code title="get /whatsapp/phone_numbers/{phone_number}/conversational_components">client.whatsapp.phoneNumbers.conversationalComponents.<a href="./src/resources/whatsapp/phone-numbers/conversational-components.ts">list</a>(phoneNumber) -> ConversationalComponentListResponse</code>
- <code title="patch /whatsapp/phone_numbers/{phone_number}/conversational_components">client.whatsapp.phoneNumbers.conversationalComponents.<a href="./src/resources/whatsapp/phone-numbers/conversational-components.ts">patchAll</a>(phoneNumber, { ...params }) -> ConversationalComponentPatchAllResponse</code>

### CallingRouting

Types:

- <code><a href="./src/resources/whatsapp/phone-numbers/calling-routing.ts">WhatsappCallingRoutingData</a></code>
- <code><a href="./src/resources/whatsapp/phone-numbers/calling-routing.ts">CallingRoutingListResponse</a></code>
- <code><a href="./src/resources/whatsapp/phone-numbers/calling-routing.ts">CallingRoutingPatchAllResponse</a></code>

Methods:

- <code title="get /whatsapp/phone_numbers/{id}/calling_routing">client.whatsapp.phoneNumbers.callingRouting.<a href="./src/resources/whatsapp/phone-numbers/calling-routing.ts">list</a>(id) -> CallingRoutingListResponse</code>
- <code title="patch /whatsapp/phone_numbers/{id}/calling_routing">client.whatsapp.phoneNumbers.callingRouting.<a href="./src/resources/whatsapp/phone-numbers/calling-routing.ts">patchAll</a>(id, { ...params }) -> CallingRoutingPatchAllResponse</code>

## UserData

Types:

- <code><a href="./src/resources/whatsapp/user-data.ts">WhatsappUserData</a></code>
- <code><a href="./src/resources/whatsapp/user-data.ts">UserDataRetrieveResponse</a></code>
- <code><a href="./src/resources/whatsapp/user-data.ts">UserDataUpdateResponse</a></code>

Methods:

- <code title="get /whatsapp/user_data">client.whatsapp.userData.<a href="./src/resources/whatsapp/user-data.ts">retrieve</a>() -> UserDataRetrieveResponse</code>
- <code title="patch /whatsapp/user_data">client.whatsapp.userData.<a href="./src/resources/whatsapp/user-data.ts">update</a>({ ...params }) -> UserDataUpdateResponse</code>

## Signup

Types:

- <code><a href="./src/resources/whatsapp/signup.ts">SignupListResponse</a></code>
- <code><a href="./src/resources/whatsapp/signup.ts">SignupRetrieveStatusResponse</a></code>

Methods:

- <code title="get /whatsapp/signup">client.whatsapp.signup.<a href="./src/resources/whatsapp/signup.ts">list</a>({ ...params }) -> SignupListResponsesDefaultFlatPagination</code>
- <code title="get /whatsapp/signup/{id}/status">client.whatsapp.signup.<a href="./src/resources/whatsapp/signup.ts">retrieveStatus</a>(id) -> SignupRetrieveStatusResponse</code>

## HostedSignups

Types:

- <code><a href="./src/resources/whatsapp/hosted-signups.ts">WhatsappHostedSignup</a></code>
- <code><a href="./src/resources/whatsapp/hosted-signups.ts">HostedSignupCreateResponse</a></code>
- <code><a href="./src/resources/whatsapp/hosted-signups.ts">HostedSignupRetrieveResponse</a></code>

Methods:

- <code title="get /whatsapp/hosted_signups">client.whatsapp.hostedSignups.<a href="./src/resources/whatsapp/hosted-signups.ts">list</a>({ ...params }) -> WhatsappHostedSignupsDefaultFlatPagination</code>
- <code title="post /whatsapp/hosted_signups">client.whatsapp.hostedSignups.<a href="./src/resources/whatsapp/hosted-signups.ts">create</a>({ ...params }) -> HostedSignupCreateResponse</code>
- <code title="get /whatsapp/hosted_signups/{id}">client.whatsapp.hostedSignups.<a href="./src/resources/whatsapp/hosted-signups.ts">retrieve</a>(id) -> HostedSignupRetrieveResponse</code>

# WhatsappMessageTemplates

Types:

- <code><a href="./src/resources/whatsapp-message-templates.ts">WhatsappMessageTemplateRetrieveResponse</a></code>
- <code><a href="./src/resources/whatsapp-message-templates.ts">WhatsappMessageTemplateUpdateResponse</a></code>

Methods:

- <code title="delete /whatsapp/message_templates/{id}">client.whatsappMessageTemplates.<a href="./src/resources/whatsapp-message-templates.ts">delete</a>(id) -> void</code>
- <code title="get /whatsapp/message_templates/{id}">client.whatsappMessageTemplates.<a href="./src/resources/whatsapp-message-templates.ts">retrieve</a>(id) -> WhatsappMessageTemplateRetrieveResponse</code>
- <code title="patch /whatsapp/message_templates/{id}">client.whatsappMessageTemplates.<a href="./src/resources/whatsapp-message-templates.ts">update</a>(id, { ...params }) -> WhatsappMessageTemplateUpdateResponse</code>

# X402

## CreditAccount

Types:

- <code><a href="./src/resources/x402/credit-account/credit-account.ts">CreditAccountCreateQuoteResponse</a></code>
- <code><a href="./src/resources/x402/credit-account/credit-account.ts">CreditAccountSettleResponse</a></code>

Methods:

- <code title="post /x402/credit_account">client.x402.creditAccount.<a href="./src/resources/x402/credit-account/credit-account.ts">settle</a>({ ...params }) -> CreditAccountSettleResponse</code>
- <code title="post /x402/credit_account/quote">client.x402.creditAccount.<a href="./src/resources/x402/credit-account/credit-account.ts">createQuote</a>({ ...params }) -> CreditAccountCreateQuoteResponse</code>

### Payments

Types:

- <code><a href="./src/resources/x402/credit-account/payments.ts">X402TransactionRecord</a></code>
- <code><a href="./src/resources/x402/credit-account/payments.ts">PaymentRetrieveResponse</a></code>

Methods:

- <code title="get /x402/credit_account/payments">client.x402.creditAccount.payments.<a href="./src/resources/x402/credit-account/payments.ts">list</a>({ ...params }) -> X402TransactionRecordsDefaultFlatPagination</code>
- <code title="get /x402/credit_account/payments/{id}">client.x402.creditAccount.payments.<a href="./src/resources/x402/credit-account/payments.ts">retrieve</a>(id) -> PaymentRetrieveResponse</code>

# VoiceClones

Types:

- <code><a href="./src/resources/voice-clones.ts">VoiceCloneData</a></code>
- <code><a href="./src/resources/voice-clones.ts">VoiceCloneResponse</a></code>
- <code><a href="./src/resources/voice-clones.ts">VoiceDesignsPaginationMeta</a></code>

Methods:

- <code title="get /voice_clones">client.voiceClones.<a href="./src/resources/voice-clones.ts">list</a>({ ...params }) -> VoiceCloneDataDefaultFlatPagination</code>
- <code title="post /voice_clones">client.voiceClones.<a href="./src/resources/voice-clones.ts">create</a>({ ...params }) -> VoiceCloneResponse</code>
- <code title="post /voice_clones/from_upload">client.voiceClones.<a href="./src/resources/voice-clones.ts">createFromUpload</a>({ ...params }) -> VoiceCloneResponse</code>
- <code title="delete /voice_clones/{id}">client.voiceClones.<a href="./src/resources/voice-clones.ts">delete</a>(id) -> void</code>
- <code title="patch /voice_clones/{id}">client.voiceClones.<a href="./src/resources/voice-clones.ts">update</a>(id, { ...params }) -> VoiceCloneResponse</code>
- <code title="get /voice_clones/{id}/sample">client.voiceClones.<a href="./src/resources/voice-clones.ts">downloadSample</a>(id) -> Response</code>
- <code title="post /voice_clones/from_sample">client.voiceClones.<a href="./src/resources/voice-clones.ts">fromSample</a>({ ...params }) -> VoiceCloneResponse</code>

# VoiceDesigns

Types:

- <code><a href="./src/resources/voice-designs.ts">VoiceDesignData</a></code>
- <code><a href="./src/resources/voice-designs.ts">VoiceDesignResponse</a></code>
- <code><a href="./src/resources/voice-designs.ts">VoiceDesignSummaryData</a></code>
- <code><a href="./src/resources/voice-designs.ts">VoiceDesignRenameResponse</a></code>

Methods:

- <code title="get /voice_designs">client.voiceDesigns.<a href="./src/resources/voice-designs.ts">list</a>({ ...params }) -> VoiceDesignSummaryDataDefaultFlatPagination</code>
- <code title="post /voice_designs">client.voiceDesigns.<a href="./src/resources/voice-designs.ts">create</a>({ ...params }) -> VoiceDesignResponse</code>
- <code title="delete /voice_designs/{id}">client.voiceDesigns.<a href="./src/resources/voice-designs.ts">delete</a>(id) -> void</code>
- <code title="get /voice_designs/{id}">client.voiceDesigns.<a href="./src/resources/voice-designs.ts">retrieve</a>(id, { ...params }) -> VoiceDesignResponse</code>
- <code title="patch /voice_designs/{id}">client.voiceDesigns.<a href="./src/resources/voice-designs.ts">rename</a>(id, { ...params }) -> VoiceDesignRenameResponse</code>
- <code title="get /voice_designs/{id}/sample">client.voiceDesigns.<a href="./src/resources/voice-designs.ts">downloadSample</a>(id, { ...params }) -> Response</code>
- <code title="delete /voice_designs/{id}/versions/{version}">client.voiceDesigns.<a href="./src/resources/voice-designs.ts">deleteVersion</a>(version, { ...params }) -> void</code>

# TrafficPolicyProfiles

Types:

- <code><a href="./src/resources/traffic-policy-profiles.ts">TrafficPolicyProfile</a></code>
- <code><a href="./src/resources/traffic-policy-profiles.ts">TrafficPolicyProfileCreateResponse</a></code>
- <code><a href="./src/resources/traffic-policy-profiles.ts">TrafficPolicyProfileRetrieveResponse</a></code>
- <code><a href="./src/resources/traffic-policy-profiles.ts">TrafficPolicyProfileUpdateResponse</a></code>
- <code><a href="./src/resources/traffic-policy-profiles.ts">TrafficPolicyProfileDeleteResponse</a></code>
- <code><a href="./src/resources/traffic-policy-profiles.ts">TrafficPolicyProfileListServicesResponse</a></code>

Methods:

- <code title="get /traffic_policy_profiles">client.trafficPolicyProfiles.<a href="./src/resources/traffic-policy-profiles.ts">list</a>({ ...params }) -> TrafficPolicyProfilesDefaultFlatPagination</code>
- <code title="post /traffic_policy_profiles">client.trafficPolicyProfiles.<a href="./src/resources/traffic-policy-profiles.ts">create</a>({ ...params }) -> TrafficPolicyProfileCreateResponse</code>
- <code title="get /traffic_policy_profiles/services">client.trafficPolicyProfiles.<a href="./src/resources/traffic-policy-profiles.ts">listServices</a>({ ...params }) -> TrafficPolicyProfileListServicesResponsesDefaultFlatPagination</code>
- <code title="delete /traffic_policy_profiles/{id}">client.trafficPolicyProfiles.<a href="./src/resources/traffic-policy-profiles.ts">delete</a>(id) -> TrafficPolicyProfileDeleteResponse</code>
- <code title="get /traffic_policy_profiles/{id}">client.trafficPolicyProfiles.<a href="./src/resources/traffic-policy-profiles.ts">retrieve</a>(id) -> TrafficPolicyProfileRetrieveResponse</code>
- <code title="patch /traffic_policy_profiles/{id}">client.trafficPolicyProfiles.<a href="./src/resources/traffic-policy-profiles.ts">update</a>(id, { ...params }) -> TrafficPolicyProfileUpdateResponse</code>

# Enterprises

Types:

- <code><a href="./src/resources/enterprises/enterprises.ts">BillingContact</a></code>
- <code><a href="./src/resources/enterprises/enterprises.ts">EnterprisePublic</a></code>
- <code><a href="./src/resources/enterprises/enterprises.ts">EnterprisePublicWrapped</a></code>
- <code><a href="./src/resources/enterprises/enterprises.ts">NumberReputationPaginationMeta</a></code>
- <code><a href="./src/resources/enterprises/enterprises.ts">OrganizationContact</a></code>
- <code><a href="./src/resources/enterprises/enterprises.ts">PhysicalAddress</a></code>

Methods:

- <code title="get /enterprises">client.enterprises.<a href="./src/resources/enterprises/enterprises.ts">list</a>({ ...params }) -> EnterprisePublicsDefaultFlatPagination</code>
- <code title="post /enterprises">client.enterprises.<a href="./src/resources/enterprises/enterprises.ts">create</a>({ ...params }) -> EnterprisePublicWrapped</code>
- <code title="delete /enterprises/{enterprise_id}">client.enterprises.<a href="./src/resources/enterprises/enterprises.ts">delete</a>(enterpriseID) -> void</code>
- <code title="get /enterprises/{enterprise_id}">client.enterprises.<a href="./src/resources/enterprises/enterprises.ts">retrieve</a>(enterpriseID) -> EnterprisePublicWrapped</code>
- <code title="put /enterprises/{enterprise_id}">client.enterprises.<a href="./src/resources/enterprises/enterprises.ts">update</a>(enterpriseID, { ...params }) -> EnterprisePublicWrapped</code>
- <code title="post /enterprises/{enterprise_id}/branded_calling">client.enterprises.<a href="./src/resources/enterprises/enterprises.ts">brandedCalling</a>(enterpriseID) -> EnterprisePublicWrapped</code>

## Reputation

Types:

- <code><a href="./src/resources/enterprises/reputation/reputation.ts">EnterpriseReputationPublic</a></code>
- <code><a href="./src/resources/enterprises/reputation/reputation.ts">EnterpriseReputationPublicWrapped</a></code>
- <code><a href="./src/resources/enterprises/reputation/reputation.ts">ReputationCheckFrequency</a></code>

Methods:

- <code title="delete /enterprises/{enterprise_id}/reputation">client.enterprises.reputation.<a href="./src/resources/enterprises/reputation/reputation.ts">disable</a>(enterpriseID) -> void</code>
- <code title="get /enterprises/{enterprise_id}/reputation">client.enterprises.reputation.<a href="./src/resources/enterprises/reputation/reputation.ts">retrieve</a>(enterpriseID) -> EnterpriseReputationPublicWrapped</code>
- <code title="post /enterprises/{enterprise_id}/reputation">client.enterprises.reputation.<a href="./src/resources/enterprises/reputation/reputation.ts">enable</a>(enterpriseID, { ...params }) -> EnterpriseReputationPublicWrapped</code>
- <code title="patch /enterprises/{enterprise_id}/reputation/frequency">client.enterprises.reputation.<a href="./src/resources/enterprises/reputation/reputation.ts">updateFrequency</a>(enterpriseID, { ...params }) -> EnterpriseReputationPublicWrapped</code>
- <code title="patch /enterprises/{enterprise_id}/reputation/webhook">client.enterprises.reputation.<a href="./src/resources/enterprises/reputation/reputation.ts">updateWebhook</a>(enterpriseID, { ...params }) -> EnterpriseReputationPublicWrapped</code>

### Numbers

Types:

- <code><a href="./src/resources/enterprises/reputation/numbers.ts">ReputationNumberSource</a></code>
- <code><a href="./src/resources/enterprises/reputation/numbers.ts">ReputationOwnershipStatus</a></code>
- <code><a href="./src/resources/enterprises/reputation/numbers.ts">ReputationPhoneNumber</a></code>
- <code><a href="./src/resources/enterprises/reputation/numbers.ts">ReputationPhoneNumberList</a></code>
- <code><a href="./src/resources/enterprises/reputation/numbers.ts">ReputationPhoneNumberListWithReputation</a></code>
- <code><a href="./src/resources/enterprises/reputation/numbers.ts">ReputationPhoneNumberWithReputation</a></code>
- <code><a href="./src/resources/enterprises/reputation/numbers.ts">NumberRefreshResponse</a></code>
- <code><a href="./src/resources/enterprises/reputation/numbers.ts">NumberRetrieveOwnershipResponse</a></code>

Methods:

- <code title="get /enterprises/{enterprise_id}/reputation/numbers">client.enterprises.reputation.numbers.<a href="./src/resources/enterprises/reputation/numbers.ts">list</a>(enterpriseID, { ...params }) -> ReputationPhoneNumbersDefaultFlatPagination</code>
- <code title="post /enterprises/{enterprise_id}/reputation/numbers">client.enterprises.reputation.numbers.<a href="./src/resources/enterprises/reputation/numbers.ts">associate</a>(enterpriseID, { ...params }) -> ReputationPhoneNumberList</code>
- <code title="delete /enterprises/{enterprise_id}/reputation/numbers/{phone_number}">client.enterprises.reputation.numbers.<a href="./src/resources/enterprises/reputation/numbers.ts">disassociate</a>(phoneNumber, { ...params }) -> void</code>
- <code title="get /enterprises/{enterprise_id}/reputation/numbers/{phone_number}">client.enterprises.reputation.numbers.<a href="./src/resources/enterprises/reputation/numbers.ts">retrieve</a>(phoneNumber, { ...params }) -> ReputationPhoneNumberWithReputation</code>
- <code title="post /enterprises/{enterprise_id}/reputation/numbers/refresh">client.enterprises.reputation.numbers.<a href="./src/resources/enterprises/reputation/numbers.ts">refresh</a>(enterpriseID, { ...params }) -> NumberRefreshResponse</code>
- <code title="get /enterprises/{enterprise_id}/reputation/numbers/{phone_number}/ownership">client.enterprises.reputation.numbers.<a href="./src/resources/enterprises/reputation/numbers.ts">retrieveOwnership</a>(phoneNumber, { ...params }) -> NumberRetrieveOwnershipResponse</code>
- <code title="post /enterprises/{enterprise_id}/reputation/numbers/{phone_number}/ownership_confirm">client.enterprises.reputation.numbers.<a href="./src/resources/enterprises/reputation/numbers.ts">ownershipConfirm</a>(phoneNumber, { ...params }) -> ReputationPhoneNumberWithReputation</code>

### Loa

Types:

- <code><a href="./src/resources/enterprises/reputation/loa.ts">AgentInput</a></code>
- <code><a href="./src/resources/enterprises/reputation/loa.ts">LoaListResponse</a></code>

Methods:

- <code title="patch /enterprises/{enterprise_id}/reputation/loa">client.enterprises.reputation.loa.<a href="./src/resources/enterprises/reputation/loa.ts">update</a>(enterpriseID, { ...params }) -> EnterpriseReputationPublicWrapped</code>
- <code title="post /enterprises/{enterprise_id}/reputation/loa">client.enterprises.reputation.loa.<a href="./src/resources/enterprises/reputation/loa.ts">render</a>(enterpriseID, { ...params }) -> Response</code>
- <code title="get /enterprises/{enterprise_id}/reputation/loa">client.enterprises.reputation.loa.<a href="./src/resources/enterprises/reputation/loa.ts">list</a>(enterpriseID) -> LoaListResponse</code>

### Remediation

Types:

- <code><a href="./src/resources/enterprises/reputation/remediation.ts">RemediationPerNumberResults</a></code>
- <code><a href="./src/resources/enterprises/reputation/remediation.ts">RemediationRequest</a></code>
- <code><a href="./src/resources/enterprises/reputation/remediation.ts">RemediationRequestWrapped</a></code>
- <code><a href="./src/resources/enterprises/reputation/remediation.ts">RemediationStatus</a></code>
- <code><a href="./src/resources/enterprises/reputation/remediation.ts">RemediationListResponse</a></code>

Methods:

- <code title="get /enterprises/{enterprise_id}/reputation/remediation">client.enterprises.reputation.remediation.<a href="./src/resources/enterprises/reputation/remediation.ts">list</a>(enterpriseID, { ...params }) -> RemediationListResponsesDefaultFlatPagination</code>
- <code title="post /enterprises/{enterprise_id}/reputation/remediation">client.enterprises.reputation.remediation.<a href="./src/resources/enterprises/reputation/remediation.ts">create</a>(enterpriseID, { ...params }) -> RemediationRequestWrapped</code>
- <code title="get /enterprises/{enterprise_id}/reputation/remediation/{remediation_id}">client.enterprises.reputation.remediation.<a href="./src/resources/enterprises/reputation/remediation.ts">retrieve</a>(remediationID, { ...params }) -> RemediationRequestWrapped</code>

### ExternalVerification

Types:

- <code><a href="./src/resources/enterprises/reputation/external-verification.ts">ExternalVerification</a></code>
- <code><a href="./src/resources/enterprises/reputation/external-verification.ts">ExternalVerificationStatus</a></code>
- <code><a href="./src/resources/enterprises/reputation/external-verification.ts">ExternalVerificationWrapped</a></code>

Methods:

- <code title="get /enterprises/{enterprise_id}/reputation/external_verification">client.enterprises.reputation.externalVerification.<a href="./src/resources/enterprises/reputation/external-verification.ts">list</a>(enterpriseID) -> ExternalVerificationWrapped</code>
- <code title="post /enterprises/{enterprise_id}/reputation/external_verification">client.enterprises.reputation.externalVerification.<a href="./src/resources/enterprises/reputation/external-verification.ts">create</a>(enterpriseID, { ...params }) -> ExternalVerificationWrapped</code>

## Dir

Methods:

- <code title="get /enterprises/{enterprise_id}/dir">client.enterprises.dir.<a href="./src/resources/enterprises/dir.ts">list</a>(enterpriseID, { ...params }) -> DirsDefaultFlatPagination</code>
- <code title="post /enterprises/{enterprise_id}/dir">client.enterprises.dir.<a href="./src/resources/enterprises/dir.ts">create</a>(enterpriseID, { ...params }) -> DirWrapped</code>

## VerifyEmail

Types:

- <code><a href="./src/resources/enterprises/verify-email.ts">EnterpriseEmailVerificationStatus</a></code>
- <code><a href="./src/resources/enterprises/verify-email.ts">EnterpriseEmailVerificationStatusWrapped</a></code>

Methods:

- <code title="post /enterprises/{enterprise_id}/verify_email">client.enterprises.verifyEmail.<a href="./src/resources/enterprises/verify-email.ts">create</a>(enterpriseID) -> EnterpriseEmailVerificationStatusWrapped</code>
- <code title="post /enterprises/{enterprise_id}/verify_email/confirm">client.enterprises.verifyEmail.<a href="./src/resources/enterprises/verify-email.ts">confirm</a>(enterpriseID, { ...params }) -> EnterpriseEmailVerificationStatusWrapped</code>

# Reputation

## Numbers

Methods:

- <code title="get /reputation/numbers">client.reputation.numbers.<a href="./src/resources/reputation/numbers.ts">list</a>({ ...params }) -> ReputationPhoneNumbersDefaultFlatPagination</code>
- <code title="delete /reputation/numbers/{phone_number}">client.reputation.numbers.<a href="./src/resources/reputation/numbers.ts">delete</a>(phoneNumber) -> void</code>
- <code title="get /reputation/numbers/{phone_number}">client.reputation.numbers.<a href="./src/resources/reputation/numbers.ts">retrieve</a>(phoneNumber, { ...params }) -> ReputationPhoneNumberWithReputation</code>

# TermsOfService

Types:

- <code><a href="./src/resources/terms-of-service/terms-of-service.ts">TermsOfServiceRetrieveInfoResponse</a></code>
- <code><a href="./src/resources/terms-of-service/terms-of-service.ts">TermsOfServiceRetrieveStatusResponse</a></code>

Methods:

- <code title="get /terms_of_service/status">client.termsOfService.<a href="./src/resources/terms-of-service/terms-of-service.ts">retrieveStatus</a>({ ...params }) -> TermsOfServiceRetrieveStatusResponse</code>
- <code title="get /terms_of_service/info">client.termsOfService.<a href="./src/resources/terms-of-service/terms-of-service.ts">retrieveInfo</a>({ ...params }) -> TermsOfServiceRetrieveInfoResponse</code>

## NumberReputation

Methods:

- <code title="post /terms_of_service/number_reputation/agree">client.termsOfService.numberReputation.<a href="./src/resources/terms-of-service/number-reputation.ts">agree</a>() -> TosAgreementWrapped</code>

## Agreements

Types:

- <code><a href="./src/resources/terms-of-service/agreements.ts">TosAgreement</a></code>
- <code><a href="./src/resources/terms-of-service/agreements.ts">TosAgreementWrapped</a></code>
- <code><a href="./src/resources/terms-of-service/agreements.ts">TosProductType</a></code>

Methods:

- <code title="get /terms_of_service/agreements">client.termsOfService.agreements.<a href="./src/resources/terms-of-service/agreements.ts">list</a>({ ...params }) -> TosAgreementsDefaultFlatPagination</code>
- <code title="get /terms_of_service/agreements/{agreement_id}">client.termsOfService.agreements.<a href="./src/resources/terms-of-service/agreements.ts">retrieve</a>(agreementID) -> TosAgreementWrapped</code>

## BrandedCalling

Methods:

- <code title="post /terms_of_service/branded_calling/agree">client.termsOfService.brandedCalling.<a href="./src/resources/terms-of-service/branded-calling.ts">agree</a>() -> TosAgreementWrapped</code>

# PronunciationDicts

Types:

- <code><a href="./src/resources/pronunciation-dicts.ts">PronunciationDictAliasItem</a></code>
- <code><a href="./src/resources/pronunciation-dicts.ts">PronunciationDictData</a></code>
- <code><a href="./src/resources/pronunciation-dicts.ts">PronunciationDictItem</a></code>
- <code><a href="./src/resources/pronunciation-dicts.ts">PronunciationDictPhonemeItem</a></code>
- <code><a href="./src/resources/pronunciation-dicts.ts">PronunciationDictResponse</a></code>

Methods:

- <code title="get /pronunciation_dicts">client.pronunciationDicts.<a href="./src/resources/pronunciation-dicts.ts">list</a>({ ...params }) -> PronunciationDictDataDefaultFlatPagination</code>
- <code title="post /pronunciation_dicts">client.pronunciationDicts.<a href="./src/resources/pronunciation-dicts.ts">create</a>({ ...params }) -> PronunciationDictResponse</code>
- <code title="delete /pronunciation_dicts/{id}">client.pronunciationDicts.<a href="./src/resources/pronunciation-dicts.ts">delete</a>(id) -> void</code>
- <code title="get /pronunciation_dicts/{id}">client.pronunciationDicts.<a href="./src/resources/pronunciation-dicts.ts">retrieve</a>(id) -> PronunciationDictResponse</code>
- <code title="patch /pronunciation_dicts/{id}">client.pronunciationDicts.<a href="./src/resources/pronunciation-dicts.ts">update</a>(id, { ...params }) -> PronunciationDictResponse</code>

# UacConnections

Types:

- <code><a href="./src/resources/uac-connections/uac-connections.ts">UacConnection</a></code>
- <code><a href="./src/resources/uac-connections/uac-connections.ts">UacExternalSettings</a></code>
- <code><a href="./src/resources/uac-connections/uac-connections.ts">UacInbound</a></code>
- <code><a href="./src/resources/uac-connections/uac-connections.ts">UacInboundRequest</a></code>
- <code><a href="./src/resources/uac-connections/uac-connections.ts">UacInternalSettings</a></code>
- <code><a href="./src/resources/uac-connections/uac-connections.ts">UacOutbound</a></code>
- <code><a href="./src/resources/uac-connections/uac-connections.ts">UacConnectionCreateResponse</a></code>
- <code><a href="./src/resources/uac-connections/uac-connections.ts">UacConnectionRetrieveResponse</a></code>
- <code><a href="./src/resources/uac-connections/uac-connections.ts">UacConnectionUpdateResponse</a></code>
- <code><a href="./src/resources/uac-connections/uac-connections.ts">UacConnectionDeleteResponse</a></code>

Methods:

- <code title="get /uac_connections">client.uacConnections.<a href="./src/resources/uac-connections/uac-connections.ts">list</a>({ ...params }) -> UacConnectionsDefaultFlatPagination</code>
- <code title="post /uac_connections">client.uacConnections.<a href="./src/resources/uac-connections/uac-connections.ts">create</a>({ ...params }) -> UacConnectionCreateResponse</code>
- <code title="delete /uac_connections/{id}">client.uacConnections.<a href="./src/resources/uac-connections/uac-connections.ts">delete</a>(id) -> UacConnectionDeleteResponse</code>
- <code title="get /uac_connections/{id}">client.uacConnections.<a href="./src/resources/uac-connections/uac-connections.ts">retrieve</a>(id) -> UacConnectionRetrieveResponse</code>
- <code title="patch /uac_connections/{id}">client.uacConnections.<a href="./src/resources/uac-connections/uac-connections.ts">update</a>(id, { ...params }) -> UacConnectionUpdateResponse</code>

## Actions

Types:

- <code><a href="./src/resources/uac-connections/actions.ts">ActionCheckRegistrationStatusResponse</a></code>

Methods:

- <code title="post /uac_connections/{id}/actions/check_registration_status">client.uacConnections.actions.<a href="./src/resources/uac-connections/actions.ts">checkRegistrationStatus</a>(id) -> ActionCheckRegistrationStatusResponse</code>

# VoiceSDKCallReports

Types:

- <code><a href="./src/resources/voice-sdk-call-reports.ts">VoiceSDKCallReport</a></code>
- <code><a href="./src/resources/voice-sdk-call-reports.ts">VoiceSDKCallReportLogEntry</a></code>
- <code><a href="./src/resources/voice-sdk-call-reports.ts">VoiceSDKCallReportRetrieveResponse</a></code>

Methods:

- <code title="get /voice_sdk_call_reports">client.voiceSDKCallReports.<a href="./src/resources/voice-sdk-call-reports.ts">list</a>({ ...params }) -> VoiceSDKCallReportsDefaultFlatPagination</code>
- <code title="get /voice_sdk_call_reports/{call_id}">client.voiceSDKCallReports.<a href="./src/resources/voice-sdk-call-reports.ts">retrieve</a>(callID) -> VoiceSDKCallReportRetrieveResponse</code>

# CallReasons

Types:

- <code><a href="./src/resources/call-reasons.ts">BrandedCallingPaginationMeta</a></code>
- <code><a href="./src/resources/call-reasons.ts">CallReasonListResponse</a></code>
- <code><a href="./src/resources/call-reasons.ts">CallReasonValidateResponse</a></code>

Methods:

- <code title="get /call_reasons">client.callReasons.<a href="./src/resources/call-reasons.ts">list</a>({ ...params }) -> CallReasonListResponsesDefaultFlatPagination</code>
- <code title="post /call_reasons/validate">client.callReasons.<a href="./src/resources/call-reasons.ts">validate</a>([ ...body ]) -> CallReasonValidateResponse</code>

# Dir

Types:

- <code><a href="./src/resources/dir/dir.ts">BpoAuthorizationInput</a></code>
- <code><a href="./src/resources/dir/dir.ts">Dir</a></code>
- <code><a href="./src/resources/dir/dir.ts">DirList</a></code>
- <code><a href="./src/resources/dir/dir.ts">DirStatus</a></code>
- <code><a href="./src/resources/dir/dir.ts">DirWrapped</a></code>
- <code><a href="./src/resources/dir/dir.ts">Document</a></code>
- <code><a href="./src/resources/dir/dir.ts">SignaturePayload</a></code>
- <code><a href="./src/resources/dir/dir.ts">DirDeleteResponse</a></code>
- <code><a href="./src/resources/dir/dir.ts">DirListDocumentTypesResponse</a></code>
- <code><a href="./src/resources/dir/dir.ts">DirRetrieveBpoAuthorizationsResponse</a></code>

Methods:

- <code title="get /dir">client.dir.<a href="./src/resources/dir/dir.ts">list</a>({ ...params }) -> DirsDefaultFlatPagination</code>
- <code title="get /dir/document_types">client.dir.<a href="./src/resources/dir/dir.ts">listDocumentTypes</a>() -> DirListDocumentTypesResponse</code>
- <code title="delete /dir/{dir_id}">client.dir.<a href="./src/resources/dir/dir.ts">delete</a>(dirID) -> DirDeleteResponse</code>
- <code title="get /dir/{dir_id}">client.dir.<a href="./src/resources/dir/dir.ts">retrieve</a>(dirID) -> DirWrapped</code>
- <code title="patch /dir/{dir_id}">client.dir.<a href="./src/resources/dir/dir.ts">update</a>(dirID, { ...params }) -> DirWrapped</code>
- <code title="get /dir/{dir_id}/infringement_claims">client.dir.<a href="./src/resources/dir/dir.ts">listInfringementClaims</a>(dirID, { ...params }) -> InfringementClaimsDefaultFlatPagination</code>
- <code title="put /dir/{dir_id}/infringement_update">client.dir.<a href="./src/resources/dir/dir.ts">updateInfringement</a>(dirID, { ...params }) -> DirWrapped</code>
- <code title="post /dir/{dir_id}/submit">client.dir.<a href="./src/resources/dir/dir.ts">submit</a>(dirID) -> DirWrapped</code>
- <code title="post /dir/{dir_id}/loa">client.dir.<a href="./src/resources/dir/dir.ts">newLoa</a>(dirID, { ...params }) -> Response</code>
- <code title="get /dir/{dir_id}/bpo_authorizations">client.dir.<a href="./src/resources/dir/dir.ts">retrieveBpoAuthorizations</a>(dirID, { ...params }) -> DirRetrieveBpoAuthorizationsResponse</code>
- <code title="post /dir/{dir_id}/bpo_loa">client.dir.<a href="./src/resources/dir/dir.ts">bpoLoa</a>(dirID, { ...params }) -> Response</code>

## Comments

Types:

- <code><a href="./src/resources/dir/comments.ts">CommentType</a></code>
- <code><a href="./src/resources/dir/comments.ts">DirComment</a></code>
- <code><a href="./src/resources/dir/comments.ts">CommentCreateResponse</a></code>

Methods:

- <code title="get /dir/{dir_id}/comments">client.dir.comments.<a href="./src/resources/dir/comments.ts">list</a>(dirID, { ...params }) -> DirCommentsDefaultFlatPagination</code>
- <code title="post /dir/{dir_id}/comments">client.dir.comments.<a href="./src/resources/dir/comments.ts">create</a>(dirID, { ...params }) -> CommentCreateResponse</code>

## PhoneNumberBatches

Types:

- <code><a href="./src/resources/dir/phone-number-batches.ts">DirPhoneNumberStatus</a></code>
- <code><a href="./src/resources/dir/phone-number-batches.ts">PhoneNumberBatch</a></code>
- <code><a href="./src/resources/dir/phone-number-batches.ts">PhoneNumberBatchRetrieveResponse</a></code>

Methods:

- <code title="get /dir/{dir_id}/phone_number_batches">client.dir.phoneNumberBatches.<a href="./src/resources/dir/phone-number-batches.ts">list</a>(dirID, { ...params }) -> PhoneNumberBatchesDefaultFlatPagination</code>
- <code title="get /dir/{dir_id}/phone_number_batches/{batch_id}">client.dir.phoneNumberBatches.<a href="./src/resources/dir/phone-number-batches.ts">retrieve</a>(batchID, { ...params }) -> PhoneNumberBatchRetrieveResponse</code>

## PhoneNumbers

Types:

- <code><a href="./src/resources/dir/phone-numbers.ts">DirPhoneNumber</a></code>
- <code><a href="./src/resources/dir/phone-numbers.ts">RejectionReason</a></code>
- <code><a href="./src/resources/dir/phone-numbers.ts">PhoneNumberAddResponse</a></code>
- <code><a href="./src/resources/dir/phone-numbers.ts">PhoneNumberRemoveResponse</a></code>

Methods:

- <code title="delete /dir/{dir_id}/phone_numbers">client.dir.phoneNumbers.<a href="./src/resources/dir/phone-numbers.ts">remove</a>(dirID, { ...params }) -> PhoneNumberRemoveResponse</code>
- <code title="get /dir/{dir_id}/phone_numbers">client.dir.phoneNumbers.<a href="./src/resources/dir/phone-numbers.ts">list</a>(dirID, { ...params }) -> DirPhoneNumbersDefaultFlatPagination</code>
- <code title="post /dir/{dir_id}/phone_numbers">client.dir.phoneNumbers.<a href="./src/resources/dir/phone-numbers.ts">add</a>(dirID, { ...params }) -> PhoneNumberAddResponse</code>

## References

Types:

- <code><a href="./src/resources/dir/references.ts">Reference</a></code>
- <code><a href="./src/resources/dir/references.ts">ReferenceInput</a></code>
- <code><a href="./src/resources/dir/references.ts">ReferenceList</a></code>
- <code><a href="./src/resources/dir/references.ts">ReferenceUpdateResponse</a></code>

Methods:

- <code title="get /dir/{dir_id}/references">client.dir.references.<a href="./src/resources/dir/references.ts">list</a>(dirID) -> ReferenceList</code>
- <code title="post /dir/{dir_id}/references">client.dir.references.<a href="./src/resources/dir/references.ts">create</a>(dirID, { ...params }) -> ReferenceList</code>
- <code title="patch /dir/{dir_id}/references/{ref_type}/{slot}">client.dir.references.<a href="./src/resources/dir/references.ts">update</a>(slot, { ...params }) -> ReferenceUpdateResponse</code>

## VerifyEmail

Types:

- <code><a href="./src/resources/dir/verify-email.ts">EmailVerificationStatus</a></code>
- <code><a href="./src/resources/dir/verify-email.ts">EmailVerificationStatusWrapped</a></code>

Methods:

- <code title="get /dir/{dir_id}/verify_email">client.dir.verifyEmail.<a href="./src/resources/dir/verify-email.ts">list</a>(dirID) -> EmailVerificationStatusWrapped</code>
- <code title="post /dir/{dir_id}/verify_email">client.dir.verifyEmail.<a href="./src/resources/dir/verify-email.ts">create</a>(dirID) -> EmailVerificationStatusWrapped</code>
- <code title="post /dir/{dir_id}/verify_email/confirm">client.dir.verifyEmail.<a href="./src/resources/dir/verify-email.ts">confirm</a>(dirID, { ...params }) -> EmailVerificationStatusWrapped</code>

# InfringementClaims

Types:

- <code><a href="./src/resources/infringement-claims.ts">InfringementClaim</a></code>
- <code><a href="./src/resources/infringement-claims.ts">InfringementClaimWrapped</a></code>

Methods:

- <code title="get /infringement_claims/{claim_id}">client.infringementClaims.<a href="./src/resources/infringement-claims.ts">retrieve</a>(claimID) -> InfringementClaimWrapped</code>
- <code title="post /infringement_claims/{claim_id}/contest">client.infringementClaims.<a href="./src/resources/infringement-claims.ts">contest</a>(claimID, { ...params }) -> InfringementClaimWrapped</code>

# EmailBlocks

Types:

- <code><a href="./src/resources/email-blocks/email-blocks.ts">EmailBlock</a></code>
- <code><a href="./src/resources/email-blocks/email-blocks.ts">EmailBlockResponse</a></code>
- <code><a href="./src/resources/email-blocks/email-blocks.ts">OffsetMeta</a></code>
- <code><a href="./src/resources/email-blocks/email-blocks.ts">EmailBlockRetrieveEventsResponse</a></code>
- <code><a href="./src/resources/email-blocks/email-blocks.ts">EmailBlockRetrieveExportResponse</a></code>

Methods:

- <code title="get /email_blocks">client.emailBlocks.<a href="./src/resources/email-blocks/email-blocks.ts">list</a>({ ...params }) -> EmailBlocksDefaultFlatPagination</code>
- <code title="post /email_blocks">client.emailBlocks.<a href="./src/resources/email-blocks/email-blocks.ts">create</a>({ ...params }) -> EmailBlockResponse</code>
- <code title="get /email_blocks/export">client.emailBlocks.<a href="./src/resources/email-blocks/email-blocks.ts">retrieveExport</a>({ ...params }) -> string</code>
- <code title="delete /email_blocks/{id}">client.emailBlocks.<a href="./src/resources/email-blocks/email-blocks.ts">delete</a>(id) -> EmailBlockResponse</code>
- <code title="get /email_blocks/{id}">client.emailBlocks.<a href="./src/resources/email-blocks/email-blocks.ts">retrieve</a>(id) -> EmailBlockResponse</code>
- <code title="get /email_blocks/{id}/events">client.emailBlocks.<a href="./src/resources/email-blocks/email-blocks.ts">retrieveEvents</a>(id, { ...params }) -> EmailBlockRetrieveEventsResponsesDefaultFlatPagination</code>

## Imports

Types:

- <code><a href="./src/resources/email-blocks/imports.ts">EmailBlockImport</a></code>
- <code><a href="./src/resources/email-blocks/imports.ts">EmailBlockImportResponse</a></code>

Methods:

- <code title="post /email_blocks/import">client.emailBlocks.imports.<a href="./src/resources/email-blocks/imports.ts">create</a>({ ...params }) -> EmailBlockImportResponse</code>
- <code title="get /email_blocks/import/{id}">client.emailBlocks.imports.<a href="./src/resources/email-blocks/imports.ts">retrieve</a>(id) -> EmailBlockImportResponse</code>

# EmailDomains

Types:

- <code><a href="./src/resources/email-domains/email-domains.ts">DNSRecord</a></code>
- <code><a href="./src/resources/email-domains/email-domains.ts">DomainsTrackingSettings</a></code>
- <code><a href="./src/resources/email-domains/email-domains.ts">EmailDmarcPolicy</a></code>
- <code><a href="./src/resources/email-domains/email-domains.ts">EmailDomain</a></code>
- <code><a href="./src/resources/email-domains/email-domains.ts">EmailDomainResponse</a></code>
- <code><a href="./src/resources/email-domains/email-domains.ts">EmailDomainStatus</a></code>
- <code><a href="./src/resources/email-domains/email-domains.ts">EmailDomainType</a></code>
- <code><a href="./src/resources/email-domains/email-domains.ts">EmailDomainVerification</a></code>
- <code><a href="./src/resources/email-domains/email-domains.ts">EmailDomainRetrieveDNSRecordsResponse</a></code>
- <code><a href="./src/resources/email-domains/email-domains.ts">EmailDomainRetrieveHealthResponse</a></code>

Methods:

- <code title="get /email_domains">client.emailDomains.<a href="./src/resources/email-domains/email-domains.ts">list</a>({ ...params }) -> EmailDomainsDefaultFlatPagination</code>
- <code title="post /email_domains">client.emailDomains.<a href="./src/resources/email-domains/email-domains.ts">create</a>({ ...params }) -> EmailDomainResponse</code>
- <code title="get /email_domains/{domain_id}/dns_records">client.emailDomains.<a href="./src/resources/email-domains/email-domains.ts">retrieveDNSRecords</a>(domainID) -> EmailDomainRetrieveDNSRecordsResponse</code>
- <code title="post /email_domains/{domain_id}/verify">client.emailDomains.<a href="./src/resources/email-domains/email-domains.ts">verify</a>(domainID) -> EmailDomainResponse</code>
- <code title="delete /email_domains/{id}">client.emailDomains.<a href="./src/resources/email-domains/email-domains.ts">delete</a>(id, { ...params }) -> EmailDomainResponse</code>
- <code title="get /email_domains/{id}">client.emailDomains.<a href="./src/resources/email-domains/email-domains.ts">retrieve</a>(id) -> EmailDomainResponse</code>
- <code title="patch /email_domains/{id}">client.emailDomains.<a href="./src/resources/email-domains/email-domains.ts">update</a>(id, { ...params }) -> EmailDomainResponse</code>
- <code title="get /email_domains/{id}/health">client.emailDomains.<a href="./src/resources/email-domains/email-domains.ts">retrieveHealth</a>(id) -> EmailDomainRetrieveHealthResponse</code>

## Webhooks

Types:

- <code><a href="./src/resources/email-domains/webhooks.ts">EmailWebhook</a></code>
- <code><a href="./src/resources/email-domains/webhooks.ts">EmailWebhookEvent</a></code>
- <code><a href="./src/resources/email-domains/webhooks.ts">EmailWebhookResponse</a></code>
- <code><a href="./src/resources/email-domains/webhooks.ts">OffsetPaginationMeta</a></code>

Methods:

- <code title="get /email_domains/{domain_id}/webhooks">client.emailDomains.webhooks.<a href="./src/resources/email-domains/webhooks.ts">list</a>(domainID, { ...params }) -> EmailWebhooksDefaultFlatPagination</code>
- <code title="post /email_domains/{domain_id}/webhooks">client.emailDomains.webhooks.<a href="./src/resources/email-domains/webhooks.ts">create</a>(domainID, { ...params }) -> EmailWebhookResponse</code>
- <code title="delete /email_domains/{domain_id}/webhooks/{id}">client.emailDomains.webhooks.<a href="./src/resources/email-domains/webhooks.ts">delete</a>(id, { ...params }) -> EmailWebhookResponse</code>
- <code title="get /email_domains/{domain_id}/webhooks/{id}">client.emailDomains.webhooks.<a href="./src/resources/email-domains/webhooks.ts">retrieve</a>(id, { ...params }) -> EmailWebhookResponse</code>
- <code title="patch /email_domains/{domain_id}/webhooks/{id}">client.emailDomains.webhooks.<a href="./src/resources/email-domains/webhooks.ts">update</a>(id, { ...params }) -> EmailWebhookResponse</code>

# EmailEvents

Types:

- <code><a href="./src/resources/email-events.ts">EmailEventType</a></code>
- <code><a href="./src/resources/email-events.ts">EmailWebhookRecipient</a></code>
- <code><a href="./src/resources/email-events.ts">TimeRange</a></code>
- <code><a href="./src/resources/email-events.ts">EmailEventListResponse</a></code>
- <code><a href="./src/resources/email-events.ts">EmailEventRetrieveStatsResponse</a></code>

Methods:

- <code title="get /email_events">client.emailEvents.<a href="./src/resources/email-events.ts">list</a>({ ...params }) -> EmailEventListResponsesEmailEventsCursorPagination</code>
- <code title="get /email_events/stats">client.emailEvents.<a href="./src/resources/email-events.ts">retrieveStats</a>({ ...params }) -> EmailEventRetrieveStatsResponse</code>

# EmailInboxes

Types:

- <code><a href="./src/resources/email-inboxes/email-inboxes.ts">EmailInbox</a></code>
- <code><a href="./src/resources/email-inboxes/email-inboxes.ts">EmailInboxResponse</a></code>

Methods:

- <code title="get /email_inboxes">client.emailInboxes.<a href="./src/resources/email-inboxes/email-inboxes.ts">list</a>({ ...params }) -> EmailInboxesEmailCursorPagination</code>
- <code title="post /email_inboxes">client.emailInboxes.<a href="./src/resources/email-inboxes/email-inboxes.ts">create</a>({ ...params }) -> EmailInboxResponse</code>
- <code title="delete /email_inboxes/{id}">client.emailInboxes.<a href="./src/resources/email-inboxes/email-inboxes.ts">delete</a>(id) -> void</code>
- <code title="get /email_inboxes/{id}">client.emailInboxes.<a href="./src/resources/email-inboxes/email-inboxes.ts">retrieve</a>(id) -> EmailInboxResponse</code>

## Drafts

Types:

- <code><a href="./src/resources/email-inboxes/drafts.ts">EmailAddress</a></code>
- <code><a href="./src/resources/email-inboxes/drafts.ts">EmailDraft</a></code>
- <code><a href="./src/resources/email-inboxes/drafts.ts">EmailDraftRequest</a></code>
- <code><a href="./src/resources/email-inboxes/drafts.ts">EmailDraftResponse</a></code>
- <code><a href="./src/resources/email-inboxes/drafts.ts">EmailMessage</a></code>
- <code><a href="./src/resources/email-inboxes/drafts.ts">EmailMessageResponse</a></code>

Methods:

- <code title="get /email_inboxes/{inbox_id}/drafts">client.emailInboxes.drafts.<a href="./src/resources/email-inboxes/drafts.ts">list</a>(inboxID, { ...params }) -> EmailDraftsEmailBracketCursorPagination</code>
- <code title="post /email_inboxes/{inbox_id}/drafts">client.emailInboxes.drafts.<a href="./src/resources/email-inboxes/drafts.ts">create</a>(inboxID, { ...params }) -> EmailDraftResponse</code>
- <code title="delete /email_inboxes/{inbox_id}/drafts/{draft_id}">client.emailInboxes.drafts.<a href="./src/resources/email-inboxes/drafts.ts">delete</a>(draftID, { ...params }) -> void</code>
- <code title="get /email_inboxes/{inbox_id}/drafts/{draft_id}">client.emailInboxes.drafts.<a href="./src/resources/email-inboxes/drafts.ts">retrieve</a>(draftID, { ...params }) -> EmailDraftResponse</code>
- <code title="put /email_inboxes/{inbox_id}/drafts/{draft_id}">client.emailInboxes.drafts.<a href="./src/resources/email-inboxes/drafts.ts">update</a>(draftID, { ...params }) -> EmailDraftResponse</code>
- <code title="patch /email_inboxes/{inbox_id}/drafts/{draft_id}">client.emailInboxes.drafts.<a href="./src/resources/email-inboxes/drafts.ts">patch</a>(draftID, { ...params }) -> EmailDraftResponse</code>
- <code title="post /email_inboxes/{inbox_id}/drafts/{draft_id}/send">client.emailInboxes.drafts.<a href="./src/resources/email-inboxes/drafts.ts">send</a>(draftID, { ...params }) -> EmailMessageResponse</code>

## Filters

Types:

- <code><a href="./src/resources/email-inboxes/filters.ts">InboxFilters</a></code>
- <code><a href="./src/resources/email-inboxes/filters.ts">MutateInboxFiltersRequest</a></code>
- <code><a href="./src/resources/email-inboxes/filters.ts">FilterListResponse</a></code>
- <code><a href="./src/resources/email-inboxes/filters.ts">FilterAddResponse</a></code>
- <code><a href="./src/resources/email-inboxes/filters.ts">FilterDeleteAllResponse</a></code>
- <code><a href="./src/resources/email-inboxes/filters.ts">FilterReplaceResponse</a></code>

Methods:

- <code title="delete /email_inboxes/{inbox_id}/filters">client.emailInboxes.filters.<a href="./src/resources/email-inboxes/filters.ts">deleteAll</a>(inboxID, { ...params }) -> FilterDeleteAllResponse</code>
- <code title="get /email_inboxes/{inbox_id}/filters">client.emailInboxes.filters.<a href="./src/resources/email-inboxes/filters.ts">list</a>(inboxID) -> FilterListResponse</code>
- <code title="post /email_inboxes/{inbox_id}/filters">client.emailInboxes.filters.<a href="./src/resources/email-inboxes/filters.ts">add</a>(inboxID, { ...params }) -> FilterAddResponse</code>
- <code title="put /email_inboxes/{inbox_id}/filters">client.emailInboxes.filters.<a href="./src/resources/email-inboxes/filters.ts">replace</a>(inboxID, { ...params }) -> FilterReplaceResponse</code>

## Messages

Types:

- <code><a href="./src/resources/email-inboxes/messages/messages.ts">MessageUpdateResponse</a></code>

Methods:

- <code title="get /email_inboxes/{inbox_id}/messages">client.emailInboxes.messages.<a href="./src/resources/email-inboxes/messages/messages.ts">list</a>(inboxID, { ...params }) -> InboundMessagesEmailBracketCursorPagination</code>
- <code title="patch /email_inboxes/{inbox_id}/messages/{message_id}">client.emailInboxes.messages.<a href="./src/resources/email-inboxes/messages/messages.ts">update</a>(messageID, { ...params }) -> MessageUpdateResponse</code>
- <code title="post /email_inboxes/{inbox_id}/messages/{message_id}/drafts">client.emailInboxes.messages.<a href="./src/resources/email-inboxes/messages/messages.ts">drafts</a>(messageID, { ...params }) -> EmailDraftResponse</code>

### Actions

Types:

- <code><a href="./src/resources/email-inboxes/messages/actions.ts">InboxActionEmailAddressInput</a></code>
- <code><a href="./src/resources/email-inboxes/messages/actions.ts">InboxActionRecipientInput</a></code>
- <code><a href="./src/resources/email-inboxes/messages/actions.ts">ReplyEmailInboxMessageRequest</a></code>

Methods:

- <code title="post /email_inboxes/{inbox_id}/messages/{message_id}/actions/forward">client.emailInboxes.messages.actions.<a href="./src/resources/email-inboxes/messages/actions.ts">forward</a>(messageID, { ...params }) -> EmailMessageResponse</code>
- <code title="post /email_inboxes/{inbox_id}/messages/{message_id}/actions/reply">client.emailInboxes.messages.actions.<a href="./src/resources/email-inboxes/messages/actions.ts">reply</a>(messageID, { ...params }) -> EmailMessageResponse</code>
- <code title="post /email_inboxes/{inbox_id}/messages/{message_id}/actions/reply_all">client.emailInboxes.messages.actions.<a href="./src/resources/email-inboxes/messages/actions.ts">replyAll</a>(messageID, { ...params }) -> EmailMessageResponse</code>

### Labels

Types:

- <code><a href="./src/resources/email-inboxes/messages/labels.ts">LabelMutationRequest</a></code>
- <code><a href="./src/resources/email-inboxes/messages/labels.ts">LabelCreateResponse</a></code>
- <code><a href="./src/resources/email-inboxes/messages/labels.ts">LabelDeleteAllResponse</a></code>

Methods:

- <code title="delete /email_inboxes/{inbox_id}/messages/{message_id}/labels">client.emailInboxes.messages.labels.<a href="./src/resources/email-inboxes/messages/labels.ts">deleteAll</a>(messageID, { ...params }) -> LabelDeleteAllResponse</code>
- <code title="post /email_inboxes/{inbox_id}/messages/{message_id}/labels">client.emailInboxes.messages.labels.<a href="./src/resources/email-inboxes/messages/labels.ts">create</a>(messageID, { ...params }) -> LabelCreateResponse</code>

## Threads

Types:

- <code><a href="./src/resources/email-inboxes/threads/threads.ts">EmailPaginationMeta</a></code>
- <code><a href="./src/resources/email-inboxes/threads/threads.ts">InboundEmailAddress</a></code>
- <code><a href="./src/resources/email-inboxes/threads/threads.ts">InboundThread</a></code>
- <code><a href="./src/resources/email-inboxes/threads/threads.ts">InboundThreadDetail</a></code>
- <code><a href="./src/resources/email-inboxes/threads/threads.ts">InboundThreadListResponse</a></code>
- <code><a href="./src/resources/email-inboxes/threads/threads.ts">ThreadMessage</a></code>
- <code><a href="./src/resources/email-inboxes/threads/threads.ts">ThreadRetrieveResponse</a></code>

Methods:

- <code title="get /email_inboxes/{inbox_id}/threads">client.emailInboxes.threads.<a href="./src/resources/email-inboxes/threads/threads.ts">list</a>(inboxID, { ...params }) -> InboundThreadsEmailBracketCursorPagination</code>
- <code title="get /email_inboxes/{inbox_id}/threads/{thread_id}">client.emailInboxes.threads.<a href="./src/resources/email-inboxes/threads/threads.ts">retrieve</a>(threadID, { ...params }) -> ThreadRetrieveResponse</code>

### Labels

Types:

- <code><a href="./src/resources/email-inboxes/threads/labels.ts">LabelCreateResponse</a></code>
- <code><a href="./src/resources/email-inboxes/threads/labels.ts">LabelDeleteAllResponse</a></code>

Methods:

- <code title="delete /email_inboxes/{inbox_id}/threads/{thread_id}/labels">client.emailInboxes.threads.labels.<a href="./src/resources/email-inboxes/threads/labels.ts">deleteAll</a>(threadID, { ...params }) -> LabelDeleteAllResponse</code>
- <code title="post /email_inboxes/{inbox_id}/threads/{thread_id}/labels">client.emailInboxes.threads.labels.<a href="./src/resources/email-inboxes/threads/labels.ts">create</a>(threadID, { ...params }) -> LabelCreateResponse</code>

# EmailMessages

Types:

- <code><a href="./src/resources/email-messages/email-messages.ts">AttachmentRequest</a></code>
- <code><a href="./src/resources/email-messages/email-messages.ts">EmailAddressInput</a></code>
- <code><a href="./src/resources/email-messages/email-messages.ts">EmailMessageDetailResponse</a></code>
- <code><a href="./src/resources/email-messages/email-messages.ts">MessageEvent</a></code>
- <code><a href="./src/resources/email-messages/email-messages.ts">SuppressedRecipient</a></code>
- <code><a href="./src/resources/email-messages/email-messages.ts">TrackingSettings</a></code>
- <code><a href="./src/resources/email-messages/email-messages.ts">EmailMessageBatchResponse</a></code>

Methods:

- <code title="delete /email_messages">client.emailMessages.<a href="./src/resources/email-messages/email-messages.ts">deleteAll</a>({ ...params }) -> void</code>
- <code title="get /email_messages">client.emailMessages.<a href="./src/resources/email-messages/email-messages.ts">list</a>({ ...params }) -> EmailMessagesEmailCursorPagination</code>
- <code title="post /email_messages">client.emailMessages.<a href="./src/resources/email-messages/email-messages.ts">create</a>({ ...params }) -> EmailMessageResponse</code>
- <code title="post /email_messages/batch">client.emailMessages.<a href="./src/resources/email-messages/email-messages.ts">batch</a>({ ...params }) -> EmailMessageBatchResponse</code>
- <code title="get /email_messages/{email_id}/events">client.emailMessages.<a href="./src/resources/email-messages/email-messages.ts">retrieveEvents</a>(emailID, { ...params }) -> MessageEventsEmailCursorPagination</code>
- <code title="delete /email_messages/{email_id}/schedule">client.emailMessages.<a href="./src/resources/email-messages/email-messages.ts">deleteSchedule</a>(emailID) -> EmailMessageResponse</code>
- <code title="delete /email_messages/{id}">client.emailMessages.<a href="./src/resources/email-messages/email-messages.ts">delete</a>(id) -> void</code>
- <code title="get /email_messages/{id}">client.emailMessages.<a href="./src/resources/email-messages/email-messages.ts">retrieve</a>(id) -> EmailMessageDetailResponse</code>
- <code title="patch /email_messages/{email_id}/schedule">client.emailMessages.<a href="./src/resources/email-messages/email-messages.ts">updateSchedule</a>(emailID, { ...params }) -> EmailMessageDetailResponse</code>

## Recipients

Types:

- <code><a href="./src/resources/email-messages/recipients.ts">EmailRecipient</a></code>
- <code><a href="./src/resources/email-messages/recipients.ts">RecipientRetrieveResponse</a></code>

Methods:

- <code title="get /email_messages/{email_id}/recipients">client.emailMessages.recipients.<a href="./src/resources/email-messages/recipients.ts">list</a>(emailID, { ...params }) -> EmailRecipientsEmailCursorPagination</code>
- <code title="get /email_messages/{email_id}/recipients/{recipient_id}">client.emailMessages.recipients.<a href="./src/resources/email-messages/recipients.ts">retrieve</a>(recipientID, { ...params }) -> RecipientRetrieveResponse</code>

# EmailTemplates

Types:

- <code><a href="./src/resources/email-templates.ts">EmailTemplate</a></code>
- <code><a href="./src/resources/email-templates.ts">EmailTemplateCommon</a></code>
- <code><a href="./src/resources/email-templates.ts">EmailTemplateResponse</a></code>
- <code><a href="./src/resources/email-templates.ts">UpdateEmailTemplateRequest</a></code>
- <code><a href="./src/resources/email-templates.ts">VariableSchemaEntry</a></code>
- <code><a href="./src/resources/email-templates.ts">EmailTemplateRenderResponse</a></code>

Methods:

- <code title="get /email_templates">client.emailTemplates.<a href="./src/resources/email-templates.ts">list</a>({ ...params }) -> EmailTemplatesEmailCursorPagination</code>
- <code title="post /email_templates">client.emailTemplates.<a href="./src/resources/email-templates.ts">create</a>({ ...params }) -> EmailTemplateResponse</code>
- <code title="delete /email_templates/{id}">client.emailTemplates.<a href="./src/resources/email-templates.ts">delete</a>(id) -> void</code>
- <code title="get /email_templates/{id}">client.emailTemplates.<a href="./src/resources/email-templates.ts">retrieve</a>(id) -> EmailTemplateResponse</code>
- <code title="put /email_templates/{id}">client.emailTemplates.<a href="./src/resources/email-templates.ts">replace</a>(id, { ...params }) -> EmailTemplateResponse</code>
- <code title="patch /email_templates/{id}">client.emailTemplates.<a href="./src/resources/email-templates.ts">update</a>(id, { ...params }) -> EmailTemplateResponse</code>
- <code title="post /email_templates/{id}/render">client.emailTemplates.<a href="./src/resources/email-templates.ts">render</a>(id, { ...params }) -> EmailTemplateRenderResponse</code>

# EmailThreads

Types:

- <code><a href="./src/resources/email-threads.ts">EmailThreadRetrieveResponse</a></code>

Methods:

- <code title="get /email_threads">client.emailThreads.<a href="./src/resources/email-threads.ts">list</a>({ ...params }) -> InboundThreadsEmailBracketCursorPagination</code>
- <code title="get /email_threads/{thread_id}">client.emailThreads.<a href="./src/resources/email-threads.ts">retrieve</a>(threadID, { ...params }) -> EmailThreadRetrieveResponse</code>

# EmailUnsubscribeGroups

Types:

- <code><a href="./src/resources/email-unsubscribe-groups/email-unsubscribe-groups.ts">GroupListMeta</a></code>
- <code><a href="./src/resources/email-unsubscribe-groups/email-unsubscribe-groups.ts">UnsubscribeGroup</a></code>
- <code><a href="./src/resources/email-unsubscribe-groups/email-unsubscribe-groups.ts">UnsubscribeGroupResponse</a></code>

Methods:

- <code title="get /email_unsubscribe_groups">client.emailUnsubscribeGroups.<a href="./src/resources/email-unsubscribe-groups/email-unsubscribe-groups.ts">list</a>({ ...params }) -> UnsubscribeGroupsDefaultFlatPagination</code>
- <code title="post /email_unsubscribe_groups">client.emailUnsubscribeGroups.<a href="./src/resources/email-unsubscribe-groups/email-unsubscribe-groups.ts">create</a>({ ...params }) -> UnsubscribeGroupResponse</code>
- <code title="delete /email_unsubscribe_groups/{id}">client.emailUnsubscribeGroups.<a href="./src/resources/email-unsubscribe-groups/email-unsubscribe-groups.ts">delete</a>(id, { ...params }) -> void</code>
- <code title="get /email_unsubscribe_groups/{id}">client.emailUnsubscribeGroups.<a href="./src/resources/email-unsubscribe-groups/email-unsubscribe-groups.ts">retrieve</a>(id) -> UnsubscribeGroupResponse</code>
- <code title="patch /email_unsubscribe_groups/{id}">client.emailUnsubscribeGroups.<a href="./src/resources/email-unsubscribe-groups/email-unsubscribe-groups.ts">update</a>(id, { ...params }) -> UnsubscribeGroupResponse</code>

## Suppressions

Methods:

- <code title="get /email_unsubscribe_groups/{id}/suppressions">client.emailUnsubscribeGroups.suppressions.<a href="./src/resources/email-unsubscribe-groups/suppressions.ts">list</a>(id, { ...params }) -> EmailBlocksDefaultFlatPagination</code>
- <code title="post /email_unsubscribe_groups/{id}/suppressions">client.emailUnsubscribeGroups.suppressions.<a href="./src/resources/email-unsubscribe-groups/suppressions.ts">create</a>(id, { ...params }) -> EmailBlockResponse</code>
- <code title="delete /email_unsubscribe_groups/{id}/suppressions/{email}">client.emailUnsubscribeGroups.suppressions.<a href="./src/resources/email-unsubscribe-groups/suppressions.ts">delete</a>(email, { ...params }) -> void</code>

# EmailValidations

Types:

- <code><a href="./src/resources/email-validations/email-validations.ts">EmailValidationCheck</a></code>
- <code><a href="./src/resources/email-validations/email-validations.ts">EmailValidationChecks</a></code>
- <code><a href="./src/resources/email-validations/email-validations.ts">EmailValidationCreateResponse</a></code>

Methods:

- <code title="post /email_validations">client.emailValidations.<a href="./src/resources/email-validations/email-validations.ts">create</a>({ ...params }) -> EmailValidationCreateResponse</code>

## Batch

Types:

- <code><a href="./src/resources/email-validations/batch.ts">EmailValidationBatchStatus</a></code>
- <code><a href="./src/resources/email-validations/batch.ts">BatchCreateResponse</a></code>
- <code><a href="./src/resources/email-validations/batch.ts">BatchRetrieveResponse</a></code>

Methods:

- <code title="post /email_validations/batch">client.emailValidations.batch.<a href="./src/resources/email-validations/batch.ts">create</a>({ ...params }) -> BatchCreateResponse</code>
- <code title="get /email_validations/batch/{id}">client.emailValidations.batch.<a href="./src/resources/email-validations/batch.ts">retrieve</a>(id) -> BatchRetrieveResponse</code>

# Pricing

## Products

Types:

- <code><a href="./src/resources/pricing/products.ts">PricingPaginationMeta</a></code>
- <code><a href="./src/resources/pricing/products.ts">PricingTier</a></code>
- <code><a href="./src/resources/pricing/products.ts">ProductRetrieveResponse</a></code>
- <code><a href="./src/resources/pricing/products.ts">ProductListResponse</a></code>

Methods:

- <code title="get /pricing/products">client.pricing.products.<a href="./src/resources/pricing/products.ts">list</a>({ ...params }) -> ProductListResponsesDefaultFlatPagination</code>
- <code title="get /pricing/products/{slug}">client.pricing.products.<a href="./src/resources/pricing/products.ts">retrieve</a>(slug, { ...params }) -> ProductRetrieveResponsesDefaultFlatPagination</code>

# WebSearch

Types:

- <code><a href="./src/resources/web-search/web-search.ts">WebSearchResult</a></code>
- <code><a href="./src/resources/web-search/web-search.ts">WebSearchCreateResponse</a></code>
- <code><a href="./src/resources/web-search/web-search.ts">WebSearchContentsResponse</a></code>

Methods:

- <code title="post /web_search">client.webSearch.<a href="./src/resources/web-search/web-search.ts">create</a>({ ...params }) -> WebSearchCreateResponse</code>
- <code title="post /web_search/contents">client.webSearch.<a href="./src/resources/web-search/web-search.ts">contents</a>({ ...params }) -> WebSearchContentsResponse</code>

## Research

Types:

- <code><a href="./src/resources/web-search/research.ts">ResearchCitation</a></code>
- <code><a href="./src/resources/web-search/research.ts">ResearchCreateResponse</a></code>
- <code><a href="./src/resources/web-search/research.ts">ResearchRetrieveResponse</a></code>

Methods:

- <code title="post /web_search/research">client.webSearch.research.<a href="./src/resources/web-search/research.ts">create</a>({ ...params }) -> ResearchCreateResponse</code>
- <code title="get /web_search/research/{task_id}">client.webSearch.research.<a href="./src/resources/web-search/research.ts">retrieve</a>(taskID) -> ResearchRetrieveResponse</code>

# MeetingSessions

Types:

- <code><a href="./src/resources/meeting-sessions/meeting-sessions.ts">MeetingSession</a></code>
- <code><a href="./src/resources/meeting-sessions/meeting-sessions.ts">MeetingSessionLeavePolicy</a></code>
- <code><a href="./src/resources/meeting-sessions/meeting-sessions.ts">MeetingSessionRecordingDestination</a></code>
- <code><a href="./src/resources/meeting-sessions/meeting-sessions.ts">MeetingSessionRecordingExport</a></code>
- <code><a href="./src/resources/meeting-sessions/meeting-sessions.ts">MeetingSessionResponse</a></code>
- <code><a href="./src/resources/meeting-sessions/meeting-sessions.ts">MeetingSessionListResponse</a></code>
- <code><a href="./src/resources/meeting-sessions/meeting-sessions.ts">MeetingSessionDeleteRecordingMediaResponse</a></code>
- <code><a href="./src/resources/meeting-sessions/meeting-sessions.ts">MeetingSessionDeleteTranscriptResponse</a></code>
- <code><a href="./src/resources/meeting-sessions/meeting-sessions.ts">MeetingSessionRetrieveEventsResponse</a></code>
- <code><a href="./src/resources/meeting-sessions/meeting-sessions.ts">MeetingSessionRetrieveMeetingResponse</a></code>
- <code><a href="./src/resources/meeting-sessions/meeting-sessions.ts">MeetingSessionRetrieveRecordingsResponse</a></code>
- <code><a href="./src/resources/meeting-sessions/meeting-sessions.ts">MeetingSessionRetrieveTranscriptResponse</a></code>

Methods:

- <code title="get /meeting_sessions">client.meetingSessions.<a href="./src/resources/meeting-sessions/meeting-sessions.ts">list</a>({ ...params }) -> MeetingSessionListResponse</code>
- <code title="post /meeting_sessions">client.meetingSessions.<a href="./src/resources/meeting-sessions/meeting-sessions.ts">create</a>({ ...params }) -> MeetingSessionResponse</code>
- <code title="delete /meeting_sessions/{id}">client.meetingSessions.<a href="./src/resources/meeting-sessions/meeting-sessions.ts">delete</a>(id) -> MeetingSessionResponse</code>
- <code title="get /meeting_sessions/{id}">client.meetingSessions.<a href="./src/resources/meeting-sessions/meeting-sessions.ts">retrieve</a>(id) -> MeetingSessionResponse</code>
- <code title="patch /meeting_sessions/{id}">client.meetingSessions.<a href="./src/resources/meeting-sessions/meeting-sessions.ts">update</a>(id, { ...params }) -> MeetingSessionResponse</code>
- <code title="get /meeting_sessions/{id}/events">client.meetingSessions.<a href="./src/resources/meeting-sessions/meeting-sessions.ts">retrieveEvents</a>(id, { ...params }) -> MeetingSessionRetrieveEventsResponse</code>
- <code title="delete /meeting_sessions/{id}/recording_media">client.meetingSessions.<a href="./src/resources/meeting-sessions/meeting-sessions.ts">deleteRecordingMedia</a>(id) -> MeetingSessionDeleteRecordingMediaResponse</code>
- <code title="get /meeting_sessions/{id}/transcript">client.meetingSessions.<a href="./src/resources/meeting-sessions/meeting-sessions.ts">retrieveTranscript</a>(id, { ...params }) -> MeetingSessionRetrieveTranscriptResponse</code>
- <code title="get /meeting_sessions/{id}/recordings">client.meetingSessions.<a href="./src/resources/meeting-sessions/meeting-sessions.ts">retrieveRecordings</a>(id) -> MeetingSessionRetrieveRecordingsResponse</code>
- <code title="get /meeting_sessions/{id}/meeting">client.meetingSessions.<a href="./src/resources/meeting-sessions/meeting-sessions.ts">retrieveMeeting</a>(id) -> MeetingSessionRetrieveMeetingResponse</code>
- <code title="delete /meeting_sessions/{id}/transcript">client.meetingSessions.<a href="./src/resources/meeting-sessions/meeting-sessions.ts">deleteTranscript</a>(id) -> MeetingSessionDeleteTranscriptResponse</code>

## Actions

Types:

- <code><a href="./src/resources/meeting-sessions/actions.ts">ActionAcceptedResponse</a></code>

Methods:

- <code title="post /meeting_sessions/{id}/actions/send_chat">client.meetingSessions.actions.<a href="./src/resources/meeting-sessions/actions.ts">sendChat</a>(id, { ...params }) -> ActionAcceptedResponse</code>
- <code title="post /meeting_sessions/{id}/actions/speak">client.meetingSessions.actions.<a href="./src/resources/meeting-sessions/actions.ts">speak</a>(id, { ...params }) -> ActionAcceptedResponse</code>
- <code title="post /meeting_sessions/{id}/actions/stop_speaking">client.meetingSessions.actions.<a href="./src/resources/meeting-sessions/actions.ts">stopSpeaking</a>(id) -> ActionAcceptedResponse</code>

## Artifacts

Types:

- <code><a href="./src/resources/meeting-sessions/artifacts.ts">MeetingSessionArtifact</a></code>
- <code><a href="./src/resources/meeting-sessions/artifacts.ts">MeetingSessionArtifactResponse</a></code>
- <code><a href="./src/resources/meeting-sessions/artifacts.ts">ArtifactListResponse</a></code>

Methods:

- <code title="get /meeting_sessions/{id}/artifacts">client.meetingSessions.artifacts.<a href="./src/resources/meeting-sessions/artifacts.ts">list</a>(id) -> ArtifactListResponse</code>
- <code title="post /meeting_sessions/{id}/artifacts">client.meetingSessions.artifacts.<a href="./src/resources/meeting-sessions/artifacts.ts">create</a>(id, { ...params }) -> MeetingSessionArtifactResponse</code>
- <code title="get /meeting_sessions/{id}/artifacts/{artifact_id}">client.meetingSessions.artifacts.<a href="./src/resources/meeting-sessions/artifacts.ts">retrieve</a>(artifactID, { ...params }) -> MeetingSessionArtifactResponse</code>

# ExternalRequirements

## SubNumberOrders

Types:

- <code><a href="./src/resources/external-requirements/sub-number-orders.ts">SubNumberOrderRetrieveResponse</a></code>
- <code><a href="./src/resources/external-requirements/sub-number-orders.ts">SubNumberOrderUpdateResponse</a></code>

Methods:

- <code title="get /external_requirements/{regulatory_requirement_id}/sub_number_orders/{sub_number_order_id}">client.externalRequirements.subNumberOrders.<a href="./src/resources/external-requirements/sub-number-orders.ts">retrieve</a>(subNumberOrderID, { ...params }) -> SubNumberOrderRetrieveResponse</code>
- <code title="post /external_requirements/{regulatory_requirement_id}/sub_number_orders/{sub_number_order_id}">client.externalRequirements.subNumberOrders.<a href="./src/resources/external-requirements/sub-number-orders.ts">update</a>(subNumberOrderID, { ...params }) -> SubNumberOrderUpdateResponse</code>

# Compute

Types:

- <code><a href="./src/resources/compute/compute.ts">ComputeRetrieveResponse</a></code>

Methods:

- <code title="get /compute/actors/{id}">client.compute.<a href="./src/resources/compute/compute.ts">retrieve</a>(id) -> ComputeRetrieveResponse</code>

## Funcs

Types:

- <code><a href="./src/resources/compute/funcs/funcs.ts">FunctionsObservabilityPaginationMeta</a></code>
- <code><a href="./src/resources/compute/funcs/funcs.ts">LogsMeta</a></code>
- <code><a href="./src/resources/compute/funcs/funcs.ts">FuncListResponse</a></code>
- <code><a href="./src/resources/compute/funcs/funcs.ts">FuncRetrieveLogsResponse</a></code>
- <code><a href="./src/resources/compute/funcs/funcs.ts">FuncRetrieveMetricAggregatesResponse</a></code>
- <code><a href="./src/resources/compute/funcs/funcs.ts">FuncRetrieveRevisionsResponse</a></code>
- <code><a href="./src/resources/compute/funcs/funcs.ts">FuncRetrieveShipInspectionResponse</a></code>

Methods:

- <code title="get /compute/funcs/{id}/logs">client.compute.funcs.<a href="./src/resources/compute/funcs/funcs.ts">retrieveLogs</a>(id, { ...params }) -> FuncRetrieveLogsResponse</code>
- <code title="get /compute/funcs/{id}/metric_aggregates">client.compute.funcs.<a href="./src/resources/compute/funcs/funcs.ts">retrieveMetricAggregates</a>(id, { ...params }) -> FuncRetrieveMetricAggregatesResponse</code>
- <code title="get /compute/funcs/{id}/revisions">client.compute.funcs.<a href="./src/resources/compute/funcs/funcs.ts">retrieveRevisions</a>(id, { ...params }) -> FuncRetrieveRevisionsResponse</code>
- <code title="get /compute/funcs/{id}/ship_inspection">client.compute.funcs.<a href="./src/resources/compute/funcs/funcs.ts">retrieveShipInspection</a>(id) -> FuncRetrieveShipInspectionResponse</code>
- <code title="get /compute/funcs">client.compute.funcs.<a href="./src/resources/compute/funcs/funcs.ts">list</a>({ ...params }) -> FuncListResponsesDefaultFlatPagination</code>

### Export

Types:

- <code><a href="./src/resources/compute/funcs/export.ts">FuncLogExportConfig</a></code>
- <code><a href="./src/resources/compute/funcs/export.ts">FuncLogExportConfigResponse</a></code>

Methods:

- <code title="delete /compute/funcs/{id}/logs/export">client.compute.funcs.export.<a href="./src/resources/compute/funcs/export.ts">deleteAll</a>(id) -> void</code>
- <code title="get /compute/funcs/{id}/logs/export">client.compute.funcs.export.<a href="./src/resources/compute/funcs/export.ts">list</a>(id) -> FuncLogExportConfigResponse</code>
- <code title="put /compute/funcs/{id}/logs/export">client.compute.funcs.export.<a href="./src/resources/compute/funcs/export.ts">create</a>(id, { ...params }) -> FuncLogExportConfigResponse</code>

# NoiseSuppressionEngines

Types:

- <code><a href="./src/resources/noise-suppression-engines.ts">NoiseSuppressionEngineListResponse</a></code>

Methods:

- <code title="get /noise_suppression_engines">client.noiseSuppressionEngines.<a href="./src/resources/noise-suppression-engines.ts">list</a>() -> NoiseSuppressionEngineListResponse</code>

# BotChallenge

Types:

- <code><a href="./src/resources/bot-challenge.ts">BotChallengeCreateResponse</a></code>

Methods:

- <code title="post /bot_challenge">client.botChallenge.<a href="./src/resources/bot-challenge.ts">create</a>({ ...params }) -> BotChallengeCreateResponse</code>

# BotSessions

Types:

- <code><a href="./src/resources/bot-sessions.ts">BotSessionListResponse</a></code>

Methods:

- <code title="get /bot_sessions">client.botSessions.<a href="./src/resources/bot-sessions.ts">list</a>({ ...params }) -> BotSessionListResponse</code>

# BotSignup

Types:

- <code><a href="./src/resources/bot-signup.ts">SuccessResponse</a></code>

Methods:

- <code title="post /bot_signup">client.botSignup.<a href="./src/resources/bot-signup.ts">create</a>({ ...params }) -> SuccessResponse</code>

# MachinePayments

Types:

- <code><a href="./src/resources/machine-payments.ts">MachinePaymentAccountCreditResponse</a></code>

Methods:

- <code title="post /machine-payments/account-credit">client.machinePayments.<a href="./src/resources/machine-payments.ts">accountCredit</a>({ ...params }) -> MachinePaymentAccountCreditResponse</code>

# SpendLimits

Types:

- <code><a href="./src/resources/spend-limits.ts">SpendLimit</a></code>
- <code><a href="./src/resources/spend-limits.ts">SpendLimitBlock</a></code>
- <code><a href="./src/resources/spend-limits.ts">SpendLimitPeriod</a></code>
- <code><a href="./src/resources/spend-limits.ts">SpendLimitResponse</a></code>
- <code><a href="./src/resources/spend-limits.ts">SpendLimitListResponse</a></code>

Methods:

- <code title="get /spend_limits">client.spendLimits.<a href="./src/resources/spend-limits.ts">list</a>() -> SpendLimitListResponse</code>
- <code title="post /spend_limits">client.spendLimits.<a href="./src/resources/spend-limits.ts">create</a>({ ...params }) -> SpendLimitResponse</code>
- <code title="delete /spend_limits/{product}">client.spendLimits.<a href="./src/resources/spend-limits.ts">delete</a>(product, { ...params }) -> SpendLimitResponse</code>
- <code title="patch /spend_limits/{product}">client.spendLimits.<a href="./src/resources/spend-limits.ts">update</a>(product, { ...params }) -> SpendLimitResponse</code>

# LlmTokenGateway

## Usage

Types:

- <code><a href="./src/resources/llm-token-gateway/usage.ts">GuardrailFinding</a></code>
- <code><a href="./src/resources/llm-token-gateway/usage.ts">UsageRetrieveExportResponse</a></code>
- <code><a href="./src/resources/llm-token-gateway/usage.ts">UsageRetrieveSummaryResponse</a></code>

Methods:

- <code title="get /llm_token_gateway/usage/summary">client.llmTokenGateway.usage.<a href="./src/resources/llm-token-gateway/usage.ts">retrieveSummary</a>({ ...params }) -> UsageRetrieveSummaryResponse</code>
- <code title="get /llm_token_gateway/usage/export">client.llmTokenGateway.usage.<a href="./src/resources/llm-token-gateway/usage.ts">retrieveExport</a>({ ...params }) -> UsageRetrieveExportResponse</code>

## Spend

Types:

- <code><a href="./src/resources/llm-token-gateway/spend.ts">SpendGroupBy</a></code>
- <code><a href="./src/resources/llm-token-gateway/spend.ts">SpendRetrieveEventsResponse</a></code>
- <code><a href="./src/resources/llm-token-gateway/spend.ts">SpendRetrieveSummaryResponse</a></code>

Methods:

- <code title="get /llm_token_gateway/spend/events">client.llmTokenGateway.spend.<a href="./src/resources/llm-token-gateway/spend.ts">retrieveEvents</a>({ ...params }) -> SpendRetrieveEventsResponse</code>
- <code title="get /llm_token_gateway/spend/summary">client.llmTokenGateway.spend.<a href="./src/resources/llm-token-gateway/spend.ts">retrieveSummary</a>({ ...params }) -> SpendRetrieveSummaryResponse</code>

## TokenGroups

Types:

- <code><a href="./src/resources/llm-token-gateway/token-groups.ts">AIGatewayResourcesPageMeta</a></code>
- <code><a href="./src/resources/llm-token-gateway/token-groups.ts">BudgetDuration</a></code>
- <code><a href="./src/resources/llm-token-gateway/token-groups.ts">TokenGroup</a></code>
- <code><a href="./src/resources/llm-token-gateway/token-groups.ts">TokenGroupResponse</a></code>

Methods:

- <code title="get /llm_token_gateway/token_groups">client.llmTokenGateway.tokenGroups.<a href="./src/resources/llm-token-gateway/token-groups.ts">list</a>({ ...params }) -> TokenGroupsDefaultFlatPagination</code>
- <code title="post /llm_token_gateway/token_groups">client.llmTokenGateway.tokenGroups.<a href="./src/resources/llm-token-gateway/token-groups.ts">create</a>({ ...params }) -> TokenGroupResponse</code>
- <code title="delete /llm_token_gateway/token_groups/{id}">client.llmTokenGateway.tokenGroups.<a href="./src/resources/llm-token-gateway/token-groups.ts">delete</a>(id, { ...params }) -> void</code>
- <code title="get /llm_token_gateway/token_groups/{id}">client.llmTokenGateway.tokenGroups.<a href="./src/resources/llm-token-gateway/token-groups.ts">retrieve</a>(id) -> TokenGroupResponse</code>
- <code title="patch /llm_token_gateway/token_groups/{id}">client.llmTokenGateway.tokenGroups.<a href="./src/resources/llm-token-gateway/token-groups.ts">update</a>(id, { ...params }) -> TokenGroupResponse</code>

## TokenKeys

Types:

- <code><a href="./src/resources/llm-token-gateway/token-keys.ts">TokenKey</a></code>
- <code><a href="./src/resources/llm-token-gateway/token-keys.ts">TokenKeyResponse</a></code>

Methods:

- <code title="get /llm_token_gateway/token_keys">client.llmTokenGateway.tokenKeys.<a href="./src/resources/llm-token-gateway/token-keys.ts">list</a>({ ...params }) -> TokenKeysDefaultFlatPagination</code>
- <code title="post /llm_token_gateway/token_keys">client.llmTokenGateway.tokenKeys.<a href="./src/resources/llm-token-gateway/token-keys.ts">create</a>({ ...params }) -> TokenKeyResponse</code>
- <code title="delete /llm_token_gateway/token_keys/{id}">client.llmTokenGateway.tokenKeys.<a href="./src/resources/llm-token-gateway/token-keys.ts">delete</a>(id, { ...params }) -> void</code>
- <code title="get /llm_token_gateway/token_keys/{id}">client.llmTokenGateway.tokenKeys.<a href="./src/resources/llm-token-gateway/token-keys.ts">retrieve</a>(id) -> TokenKeyResponse</code>
- <code title="patch /llm_token_gateway/token_keys/{id}">client.llmTokenGateway.tokenKeys.<a href="./src/resources/llm-token-gateway/token-keys.ts">update</a>(id, { ...params }) -> TokenKeyResponse</code>

# SipRegistrationStatus

Types:

- <code><a href="./src/resources/sip-registration-status.ts">SipRegistrationStatusListResponse</a></code>

Methods:

- <code title="get /sip_registration_status">client.sipRegistrationStatus.<a href="./src/resources/sip-registration-status.ts">list</a>({ ...params }) -> SipRegistrationStatusListResponse</code>

# DialMetrics

Types:

- <code><a href="./src/resources/dial-metrics.ts">DialMetricListResponse</a></code>

Methods:

- <code title="get /dial_metrics">client.dialMetrics.<a href="./src/resources/dial-metrics.ts">list</a>({ ...params }) -> DialMetricListResponsesCloudfsCursorPagination</code>

# TailscaleSubnetRouters

Types:

- <code><a href="./src/resources/tailscale-subnet-routers.ts">TailscaleSubnetRouter</a></code>
- <code><a href="./src/resources/tailscale-subnet-routers.ts">TailscaleSubnetRouterCreateResponse</a></code>
- <code><a href="./src/resources/tailscale-subnet-routers.ts">TailscaleSubnetRouterRetrieveResponse</a></code>
- <code><a href="./src/resources/tailscale-subnet-routers.ts">TailscaleSubnetRouterUpdateResponse</a></code>
- <code><a href="./src/resources/tailscale-subnet-routers.ts">TailscaleSubnetRouterDeleteResponse</a></code>

Methods:

- <code title="get /tailscale_subnet_routers">client.tailscaleSubnetRouters.<a href="./src/resources/tailscale-subnet-routers.ts">list</a>({ ...params }) -> TailscaleSubnetRoutersDefaultFlatPagination</code>
- <code title="post /tailscale_subnet_routers">client.tailscaleSubnetRouters.<a href="./src/resources/tailscale-subnet-routers.ts">create</a>({ ...params }) -> TailscaleSubnetRouterCreateResponse</code>
- <code title="delete /tailscale_subnet_routers/{id}">client.tailscaleSubnetRouters.<a href="./src/resources/tailscale-subnet-routers.ts">delete</a>(id) -> TailscaleSubnetRouterDeleteResponse</code>
- <code title="get /tailscale_subnet_routers/{id}">client.tailscaleSubnetRouters.<a href="./src/resources/tailscale-subnet-routers.ts">retrieve</a>(id) -> TailscaleSubnetRouterRetrieveResponse</code>
- <code title="patch /tailscale_subnet_routers/{id}">client.tailscaleSubnetRouters.<a href="./src/resources/tailscale-subnet-routers.ts">update</a>(id, { ...params }) -> TailscaleSubnetRouterUpdateResponse</code>

# ArtifactDownloads

Methods:

- <code title="get /artifact_downloads/{artifactId}">client.artifactDownloads.<a href="./src/resources/artifact-downloads.ts">retrieve</a>(artifactID, { ...params }) -> Response</code>

# Email

## DedicatedIPs

Types:

- <code><a href="./src/resources/email/dedicated-ips/dedicated-ips.ts">DedicatedIP</a></code>
- <code><a href="./src/resources/email/dedicated-ips/dedicated-ips.ts">DedicatedIPShowResponse</a></code>
- <code><a href="./src/resources/email/dedicated-ips/dedicated-ips.ts">DedicatedIPListResponse</a></code>

Methods:

- <code title="get /email/dedicated_ips">client.email.dedicatedIPs.<a href="./src/resources/email/dedicated-ips/dedicated-ips.ts">list</a>({ ...params }) -> DedicatedIPListResponse</code>
- <code title="post /email/dedicated_ips">client.email.dedicatedIPs.<a href="./src/resources/email/dedicated-ips/dedicated-ips.ts">create</a>({ ...params }) -> DedicatedIPShowResponse</code>
- <code title="delete /email/dedicated_ips/{id}">client.email.dedicatedIPs.<a href="./src/resources/email/dedicated-ips/dedicated-ips.ts">delete</a>(id, { ...params }) -> DedicatedIPShowResponse</code>
- <code title="get /email/dedicated_ips/{id}">client.email.dedicatedIPs.<a href="./src/resources/email/dedicated-ips/dedicated-ips.ts">retrieve</a>(id) -> DedicatedIPShowResponse</code>
- <code title="patch /email/dedicated_ips/{id}">client.email.dedicatedIPs.<a href="./src/resources/email/dedicated-ips/dedicated-ips.ts">update</a>(id, { ...params }) -> DedicatedIPShowResponse</code>

### Actions

Methods:

- <code title="post /email/dedicated_ips/{id}/actions/complete_warmup">client.email.dedicatedIPs.actions.<a href="./src/resources/email/dedicated-ips/actions.ts">completeWarmup</a>(id) -> DedicatedIPShowResponse</code>
- <code title="post /email/dedicated_ips/{id}/actions/pause_warmup">client.email.dedicatedIPs.actions.<a href="./src/resources/email/dedicated-ips/actions.ts">pauseWarmup</a>(id) -> DedicatedIPShowResponse</code>
- <code title="post /email/dedicated_ips/{id}/actions/resume_warmup">client.email.dedicatedIPs.actions.<a href="./src/resources/email/dedicated-ips/actions.ts">resumeWarmup</a>(id) -> DedicatedIPShowResponse</code>
- <code title="post /email/dedicated_ips/{id}/actions/start_warmup">client.email.dedicatedIPs.actions.<a href="./src/resources/email/dedicated-ips/actions.ts">startWarmup</a>(id) -> DedicatedIPShowResponse</code>

## IPPools

Types:

- <code><a href="./src/resources/email/ip-pools/ip-pools.ts">IPPool</a></code>
- <code><a href="./src/resources/email/ip-pools/ip-pools.ts">IPPoolShowResponse</a></code>
- <code><a href="./src/resources/email/ip-pools/ip-pools.ts">IPPoolListResponse</a></code>

Methods:

- <code title="get /email/ip_pools">client.email.ipPools.<a href="./src/resources/email/ip-pools/ip-pools.ts">list</a>() -> IPPoolListResponse</code>
- <code title="post /email/ip_pools">client.email.ipPools.<a href="./src/resources/email/ip-pools/ip-pools.ts">create</a>({ ...params }) -> IPPoolShowResponse</code>
- <code title="delete /email/ip_pools/{id}">client.email.ipPools.<a href="./src/resources/email/ip-pools/ip-pools.ts">delete</a>(id, { ...params }) -> void</code>
- <code title="get /email/ip_pools/{id}">client.email.ipPools.<a href="./src/resources/email/ip-pools/ip-pools.ts">retrieve</a>(id) -> IPPoolShowResponse</code>
- <code title="patch /email/ip_pools/{id}">client.email.ipPools.<a href="./src/resources/email/ip-pools/ip-pools.ts">update</a>(id, { ...params }) -> IPPoolShowResponse</code>

### IPs

Types:

- <code><a href="./src/resources/email/ip-pools/ips.ts">IPCreateResponse</a></code>

Methods:

- <code title="post /email/ip_pools/{id}/ips">client.email.ipPools.ips.<a href="./src/resources/email/ip-pools/ips.ts">create</a>(id, { ...params }) -> IPCreateResponse</code>
- <code title="delete /email/ip_pools/{id}/ips/{ip_id}">client.email.ipPools.ips.<a href="./src/resources/email/ip-pools/ips.ts">delete</a>(ipID, { ...params }) -> void</code>

# NetworkRoutes

Types:

- <code><a href="./src/resources/network-routes.ts">NetappsCursorPaginationMeta</a></code>
- <code><a href="./src/resources/network-routes.ts">NetworkRoute</a></code>
- <code><a href="./src/resources/network-routes.ts">NetworkRouteCreateResponse</a></code>
- <code><a href="./src/resources/network-routes.ts">NetworkRouteRetrieveResponse</a></code>
- <code><a href="./src/resources/network-routes.ts">NetworkRouteListResponse</a></code>

Methods:

- <code title="get /network_routes">client.networkRoutes.<a href="./src/resources/network-routes.ts">list</a>({ ...params }) -> NetworkRouteListResponse</code>
- <code title="post /network_routes">client.networkRoutes.<a href="./src/resources/network-routes.ts">create</a>({ ...params }) -> NetworkRouteCreateResponse</code>
- <code title="delete /network_routes/{id}">client.networkRoutes.<a href="./src/resources/network-routes.ts">delete</a>(id) -> void</code>
- <code title="get /network_routes/{id}">client.networkRoutes.<a href="./src/resources/network-routes.ts">retrieve</a>(id) -> NetworkRouteRetrieveResponse</code>

# PayConnectors

Types:

- <code><a href="./src/resources/pay-connectors.ts">GenericPayConnectorConfig</a></code>
- <code><a href="./src/resources/pay-connectors.ts">PayConnector</a></code>
- <code><a href="./src/resources/pay-connectors.ts">PayConnectorResponse</a></code>

Methods:

- <code title="get /pay_connectors">client.payConnectors.<a href="./src/resources/pay-connectors.ts">list</a>({ ...params }) -> PayConnectorsEmailBracketCursorPagination</code>
- <code title="post /pay_connectors">client.payConnectors.<a href="./src/resources/pay-connectors.ts">create</a>({ ...params }) -> PayConnectorResponse</code>
- <code title="delete /pay_connectors/{name}">client.payConnectors.<a href="./src/resources/pay-connectors.ts">delete</a>(name) -> void</code>
- <code title="get /pay_connectors/{name}">client.payConnectors.<a href="./src/resources/pay-connectors.ts">retrieve</a>(name) -> PayConnectorResponse</code>
- <code title="patch /pay_connectors/{name}">client.payConnectors.<a href="./src/resources/pay-connectors.ts">update</a>(name, { ...params }) -> PayConnectorResponse</code>

# Tunnels

Types:

- <code><a href="./src/resources/tunnels/tunnels.ts">Tunnel</a></code>
- <code><a href="./src/resources/tunnels/tunnels.ts">TunnelWithToken</a></code>
- <code><a href="./src/resources/tunnels/tunnels.ts">TunnelCreateResponse</a></code>
- <code><a href="./src/resources/tunnels/tunnels.ts">TunnelRetrieveResponse</a></code>
- <code><a href="./src/resources/tunnels/tunnels.ts">TunnelListResponse</a></code>

Methods:

- <code title="get /tunnels">client.tunnels.<a href="./src/resources/tunnels/tunnels.ts">list</a>({ ...params }) -> TunnelListResponse</code>
- <code title="post /tunnels">client.tunnels.<a href="./src/resources/tunnels/tunnels.ts">create</a>({ ...params }) -> TunnelCreateResponse</code>
- <code title="delete /tunnels/{id}">client.tunnels.<a href="./src/resources/tunnels/tunnels.ts">delete</a>(id) -> void</code>
- <code title="get /tunnels/{id}">client.tunnels.<a href="./src/resources/tunnels/tunnels.ts">retrieve</a>(id) -> TunnelRetrieveResponse</code>

## Actions

Types:

- <code><a href="./src/resources/tunnels/actions.ts">ActionRotateTokenResponse</a></code>

Methods:

- <code title="post /tunnels/{id}/actions/rotate_token">client.tunnels.actions.<a href="./src/resources/tunnels/actions.ts">rotateToken</a>(id) -> ActionRotateTokenResponse</code>

# UserProfile

Types:

- <code><a href="./src/resources/user-profile.ts">UserProfile</a></code>
- <code><a href="./src/resources/user-profile.ts">UserProfileListResponse</a></code>
- <code><a href="./src/resources/user-profile.ts">UserProfilePatchAllResponse</a></code>

Methods:

- <code title="get /user_profile">client.userProfile.<a href="./src/resources/user-profile.ts">list</a>() -> UserProfileListResponse</code>
- <code title="patch /user_profile">client.userProfile.<a href="./src/resources/user-profile.ts">patchAll</a>({ ...params }) -> UserProfilePatchAllResponse</code>

# AgentGateways

Types:

- <code><a href="./src/resources/agent-gateways/agent-gateways.ts">AgentGateway</a></code>
- <code><a href="./src/resources/agent-gateways/agent-gateways.ts">AgentGatewayResponse</a></code>
- <code><a href="./src/resources/agent-gateways/agent-gateways.ts">AgentGatewayRetrieveModelsResponse</a></code>
- <code><a href="./src/resources/agent-gateways/agent-gateways.ts">AgentGatewayRetrieveSpendLogsResponse</a></code>

Methods:

- <code title="get /agent_gateways">client.agentGateways.<a href="./src/resources/agent-gateways/agent-gateways.ts">list</a>({ ...params }) -> AgentGatewaysDefaultFlatPagination</code>
- <code title="post /agent_gateways">client.agentGateways.<a href="./src/resources/agent-gateways/agent-gateways.ts">create</a>({ ...params }) -> AgentGatewayResponse</code>
- <code title="delete /agent_gateways/{instance_id}">client.agentGateways.<a href="./src/resources/agent-gateways/agent-gateways.ts">delete</a>(instanceID) -> AgentGatewayResponse</code>
- <code title="get /agent_gateways/{instance_id}">client.agentGateways.<a href="./src/resources/agent-gateways/agent-gateways.ts">retrieve</a>(instanceID) -> AgentGatewayResponse</code>
- <code title="get /agent_gateways/{instance_id}/models">client.agentGateways.<a href="./src/resources/agent-gateways/agent-gateways.ts">retrieveModels</a>(instanceID) -> AgentGatewayRetrieveModelsResponse</code>
- <code title="get /agent_gateways/{instance_id}/spend_logs">client.agentGateways.<a href="./src/resources/agent-gateways/agent-gateways.ts">retrieveSpendLogs</a>(instanceID, { ...params }) -> AgentGatewayRetrieveSpendLogsResponse</code>

## APIs

Types:

- <code><a href="./src/resources/agent-gateways/apis.ts">AgentGatewayAPI</a></code>
- <code><a href="./src/resources/agent-gateways/apis.ts">AgentGatewayAPIResponse</a></code>
- <code><a href="./src/resources/agent-gateways/apis.ts">AgentGatewayNoAuth</a></code>
- <code><a href="./src/resources/agent-gateways/apis.ts">AgentGatewayOAuthClientCredentials</a></code>
- <code><a href="./src/resources/agent-gateways/apis.ts">AgentGatewayPassthroughAuth</a></code>
- <code><a href="./src/resources/agent-gateways/apis.ts">AgentGatewayShownAuth</a></code>
- <code><a href="./src/resources/agent-gateways/apis.ts">AgentGatewayStaticAuth</a></code>
- <code><a href="./src/resources/agent-gateways/apis.ts">APIListResponse</a></code>

Methods:

- <code title="get /agent_gateways/{instance_id}/apis">client.agentGateways.apis.<a href="./src/resources/agent-gateways/apis.ts">list</a>(instanceID) -> APIListResponse</code>
- <code title="post /agent_gateways/{instance_id}/apis">client.agentGateways.apis.<a href="./src/resources/agent-gateways/apis.ts">create</a>(instanceID, { ...params }) -> AgentGatewayAPIResponse</code>
- <code title="delete /agent_gateways/{instance_id}/apis/{api_id}">client.agentGateways.apis.<a href="./src/resources/agent-gateways/apis.ts">delete</a>(apiID, { ...params }) -> AgentGatewayAPIResponse</code>
- <code title="patch /agent_gateways/{instance_id}/apis/{api_id}">client.agentGateways.apis.<a href="./src/resources/agent-gateways/apis.ts">update</a>(apiID, { ...params }) -> AgentGatewayAPIResponse</code>

## Guardrails

Types:

- <code><a href="./src/resources/agent-gateways/guardrails.ts">AgentGatewayGuardrail</a></code>
- <code><a href="./src/resources/agent-gateways/guardrails.ts">AgentGatewayGuardrailResponse</a></code>
- <code><a href="./src/resources/agent-gateways/guardrails.ts">GuardrailListResponse</a></code>

Methods:

- <code title="get /agent_gateways/{instance_id}/guardrails">client.agentGateways.guardrails.<a href="./src/resources/agent-gateways/guardrails.ts">list</a>(instanceID) -> GuardrailListResponse</code>
- <code title="post /agent_gateways/{instance_id}/guardrails">client.agentGateways.guardrails.<a href="./src/resources/agent-gateways/guardrails.ts">create</a>(instanceID, { ...params }) -> AgentGatewayGuardrailResponse</code>
- <code title="delete /agent_gateways/{instance_id}/guardrails/{guardrail_id}">client.agentGateways.guardrails.<a href="./src/resources/agent-gateways/guardrails.ts">delete</a>(guardrailID, { ...params }) -> AgentGatewayGuardrailResponse</code>
- <code title="patch /agent_gateways/{instance_id}/guardrails/{guardrail_id}">client.agentGateways.guardrails.<a href="./src/resources/agent-gateways/guardrails.ts">update</a>(guardrailID, { ...params }) -> AgentGatewayGuardrailResponse</code>

## Keys

Types:

- <code><a href="./src/resources/agent-gateways/keys/keys.ts">AgentGatewayKey</a></code>
- <code><a href="./src/resources/agent-gateways/keys/keys.ts">AgentGatewayKeyResponse</a></code>
- <code><a href="./src/resources/agent-gateways/keys/keys.ts">KeyCreateResponse</a></code>
- <code><a href="./src/resources/agent-gateways/keys/keys.ts">KeyListResponse</a></code>

Methods:

- <code title="get /agent_gateways/{instance_id}/keys">client.agentGateways.keys.<a href="./src/resources/agent-gateways/keys/keys.ts">list</a>(instanceID, { ...params }) -> KeyListResponse</code>
- <code title="post /agent_gateways/{instance_id}/keys">client.agentGateways.keys.<a href="./src/resources/agent-gateways/keys/keys.ts">create</a>(instanceID, { ...params }) -> KeyCreateResponse</code>
- <code title="delete /agent_gateways/{instance_id}/keys/{key_id}">client.agentGateways.keys.<a href="./src/resources/agent-gateways/keys/keys.ts">delete</a>(keyID, { ...params }) -> AgentGatewayKeyResponse</code>
- <code title="patch /agent_gateways/{instance_id}/keys/{key_id}">client.agentGateways.keys.<a href="./src/resources/agent-gateways/keys/keys.ts">update</a>(keyID, { ...params }) -> AgentGatewayKeyResponse</code>

### ToolPermissions

Types:

- <code><a href="./src/resources/agent-gateways/keys/tool-permissions.ts">AgentGatewayToolPermissions</a></code>
- <code><a href="./src/resources/agent-gateways/keys/tool-permissions.ts">AgentGatewayToolPermissionsResponse</a></code>

Methods:

- <code title="get /agent_gateways/{instance_id}/keys/{key_id}/tool_permissions">client.agentGateways.keys.toolPermissions.<a href="./src/resources/agent-gateways/keys/tool-permissions.ts">list</a>(keyID, { ...params }) -> AgentGatewayToolPermissionsResponse</code>
- <code title="put /agent_gateways/{instance_id}/keys/{key_id}/tool_permissions">client.agentGateways.keys.toolPermissions.<a href="./src/resources/agent-gateways/keys/tool-permissions.ts">create</a>(keyID, { ...params }) -> AgentGatewayToolPermissionsResponse</code>

## McpServers

Types:

- <code><a href="./src/resources/agent-gateways/mcp-servers.ts">AgentGatewayAwsSigV4Auth</a></code>
- <code><a href="./src/resources/agent-gateways/mcp-servers.ts">AgentGatewayMcpServer</a></code>
- <code><a href="./src/resources/agent-gateways/mcp-servers.ts">AgentGatewayMcpServerResponse</a></code>
- <code><a href="./src/resources/agent-gateways/mcp-servers.ts">McpServerListResponse</a></code>

Methods:

- <code title="get /agent_gateways/{instance_id}/mcp_servers">client.agentGateways.mcpServers.<a href="./src/resources/agent-gateways/mcp-servers.ts">list</a>(instanceID) -> McpServerListResponse</code>
- <code title="post /agent_gateways/{instance_id}/mcp_servers">client.agentGateways.mcpServers.<a href="./src/resources/agent-gateways/mcp-servers.ts">create</a>(instanceID, { ...params }) -> AgentGatewayMcpServerResponse</code>
- <code title="delete /agent_gateways/{instance_id}/mcp_servers/{server_id}">client.agentGateways.mcpServers.<a href="./src/resources/agent-gateways/mcp-servers.ts">delete</a>(serverID, { ...params }) -> AgentGatewayMcpServerResponse</code>
- <code title="patch /agent_gateways/{instance_id}/mcp_servers/{server_id}">client.agentGateways.mcpServers.<a href="./src/resources/agent-gateways/mcp-servers.ts">update</a>(serverID, { ...params }) -> AgentGatewayMcpServerResponse</code>

## Policies

Types:

- <code><a href="./src/resources/agent-gateways/policies.ts">AgentGatewayPolicy</a></code>
- <code><a href="./src/resources/agent-gateways/policies.ts">AgentGatewayPolicyGuardrails</a></code>
- <code><a href="./src/resources/agent-gateways/policies.ts">AgentGatewayPolicyPipeline</a></code>
- <code><a href="./src/resources/agent-gateways/policies.ts">AgentGatewayPolicyResponse</a></code>
- <code><a href="./src/resources/agent-gateways/policies.ts">AgentGatewayPolicyStep</a></code>
- <code><a href="./src/resources/agent-gateways/policies.ts">PolicyListResponse</a></code>

Methods:

- <code title="get /agent_gateways/{instance_id}/policies">client.agentGateways.policies.<a href="./src/resources/agent-gateways/policies.ts">list</a>(instanceID) -> PolicyListResponse</code>
- <code title="post /agent_gateways/{instance_id}/policies">client.agentGateways.policies.<a href="./src/resources/agent-gateways/policies.ts">create</a>(instanceID, { ...params }) -> AgentGatewayPolicyResponse</code>
- <code title="delete /agent_gateways/{instance_id}/policies/{name}">client.agentGateways.policies.<a href="./src/resources/agent-gateways/policies.ts">delete</a>(name, { ...params }) -> AgentGatewayPolicyResponse</code>
- <code title="get /agent_gateways/{instance_id}/policies/{name}">client.agentGateways.policies.<a href="./src/resources/agent-gateways/policies.ts">retrieve</a>(name, { ...params }) -> AgentGatewayPolicyResponse</code>
- <code title="patch /agent_gateways/{instance_id}/policies/{name}">client.agentGateways.policies.<a href="./src/resources/agent-gateways/policies.ts">update</a>(name, { ...params }) -> AgentGatewayPolicyResponse</code>

## PolicyAttachments

Types:

- <code><a href="./src/resources/agent-gateways/policy-attachments.ts">AgentGatewayPolicyAttachment</a></code>
- <code><a href="./src/resources/agent-gateways/policy-attachments.ts">AgentGatewayPolicyAttachmentResponse</a></code>
- <code><a href="./src/resources/agent-gateways/policy-attachments.ts">PolicyAttachmentListResponse</a></code>

Methods:

- <code title="get /agent_gateways/{instance_id}/policy_attachments">client.agentGateways.policyAttachments.<a href="./src/resources/agent-gateways/policy-attachments.ts">list</a>(instanceID) -> PolicyAttachmentListResponse</code>
- <code title="post /agent_gateways/{instance_id}/policy_attachments">client.agentGateways.policyAttachments.<a href="./src/resources/agent-gateways/policy-attachments.ts">create</a>(instanceID, { ...params }) -> AgentGatewayPolicyAttachmentResponse</code>
- <code title="delete /agent_gateways/{instance_id}/policy_attachments/{attachment_id}">client.agentGateways.policyAttachments.<a href="./src/resources/agent-gateways/policy-attachments.ts">delete</a>(attachmentID, { ...params }) -> AgentGatewayPolicyAttachmentResponse</code>

## Teams

Types:

- <code><a href="./src/resources/agent-gateways/teams/teams.ts">AgentGatewayTeam</a></code>
- <code><a href="./src/resources/agent-gateways/teams/teams.ts">AgentGatewayTeamResponse</a></code>
- <code><a href="./src/resources/agent-gateways/teams/teams.ts">TeamListResponse</a></code>

Methods:

- <code title="get /agent_gateways/{instance_id}/teams">client.agentGateways.teams.<a href="./src/resources/agent-gateways/teams/teams.ts">list</a>(instanceID) -> TeamListResponse</code>
- <code title="post /agent_gateways/{instance_id}/teams">client.agentGateways.teams.<a href="./src/resources/agent-gateways/teams/teams.ts">create</a>(instanceID, { ...params }) -> AgentGatewayTeamResponse</code>
- <code title="delete /agent_gateways/{instance_id}/teams/{team_id}">client.agentGateways.teams.<a href="./src/resources/agent-gateways/teams/teams.ts">delete</a>(teamID, { ...params }) -> AgentGatewayTeamResponse</code>
- <code title="patch /agent_gateways/{instance_id}/teams/{team_id}">client.agentGateways.teams.<a href="./src/resources/agent-gateways/teams/teams.ts">update</a>(teamID, { ...params }) -> AgentGatewayTeamResponse</code>

### ToolPermissions

Methods:

- <code title="get /agent_gateways/{instance_id}/teams/{team_id}/tool_permissions">client.agentGateways.teams.toolPermissions.<a href="./src/resources/agent-gateways/teams/tool-permissions.ts">list</a>(teamID, { ...params }) -> AgentGatewayToolPermissionsResponse</code>
- <code title="put /agent_gateways/{instance_id}/teams/{team_id}/tool_permissions">client.agentGateways.teams.toolPermissions.<a href="./src/resources/agent-gateways/teams/tool-permissions.ts">create</a>(teamID, { ...params }) -> AgentGatewayToolPermissionsResponse</code>

## CaCertificates

Types:

- <code><a href="./src/resources/agent-gateways/ca-certificates.ts">AgentGatewayCaCertificate</a></code>
- <code><a href="./src/resources/agent-gateways/ca-certificates.ts">AgentGatewayCaCertificateResponse</a></code>

Methods:

- <code title="get /agent_gateways/{instance_id}/ca_certificates">client.agentGateways.caCertificates.<a href="./src/resources/agent-gateways/ca-certificates.ts">list</a>(instanceID, { ...params }) -> AgentGatewayCaCertificatesDefaultFlatPagination</code>
- <code title="post /agent_gateways/{instance_id}/ca_certificates">client.agentGateways.caCertificates.<a href="./src/resources/agent-gateways/ca-certificates.ts">create</a>(instanceID, { ...params }) -> AgentGatewayCaCertificateResponse</code>
- <code title="delete /agent_gateways/{instance_id}/ca_certificates/{certificate_id}">client.agentGateways.caCertificates.<a href="./src/resources/agent-gateways/ca-certificates.ts">delete</a>(certificateID, { ...params }) -> AgentGatewayCaCertificateResponse</code>
- <code title="get /agent_gateways/{instance_id}/ca_certificates/{certificate_id}">client.agentGateways.caCertificates.<a href="./src/resources/agent-gateways/ca-certificates.ts">retrieve</a>(certificateID, { ...params }) -> AgentGatewayCaCertificateResponse</code>

# CalendarConnections

Types:

- <code><a href="./src/resources/calendar-connections/calendar-connections.ts">CalendarConnection</a></code>
- <code><a href="./src/resources/calendar-connections/calendar-connections.ts">CalendarConnectionResponse</a></code>
- <code><a href="./src/resources/calendar-connections/calendar-connections.ts">MeetingSessionAssistant</a></code>
- <code><a href="./src/resources/calendar-connections/calendar-connections.ts">CalendarConnectionCreateResponse</a></code>
- <code><a href="./src/resources/calendar-connections/calendar-connections.ts">CalendarConnectionUpdateResponse</a></code>
- <code><a href="./src/resources/calendar-connections/calendar-connections.ts">CalendarConnectionListResponse</a></code>

Methods:

- <code title="get /calendar_connections">client.calendarConnections.<a href="./src/resources/calendar-connections/calendar-connections.ts">list</a>() -> CalendarConnectionListResponse</code>
- <code title="post /calendar_connections">client.calendarConnections.<a href="./src/resources/calendar-connections/calendar-connections.ts">create</a>({ ...params }) -> CalendarConnectionCreateResponse</code>
- <code title="delete /calendar_connections/{id}">client.calendarConnections.<a href="./src/resources/calendar-connections/calendar-connections.ts">delete</a>(id) -> CalendarConnectionResponse</code>
- <code title="get /calendar_connections/{id}">client.calendarConnections.<a href="./src/resources/calendar-connections/calendar-connections.ts">retrieve</a>(id) -> CalendarConnectionResponse</code>
- <code title="patch /calendar_connections/{id}">client.calendarConnections.<a href="./src/resources/calendar-connections/calendar-connections.ts">update</a>(id, { ...params }) -> CalendarConnectionUpdateResponse</code>

## Meetings

Types:

- <code><a href="./src/resources/calendar-connections/meetings.ts">CalendarMeeting</a></code>
- <code><a href="./src/resources/calendar-connections/meetings.ts">MeetingUpdateResponse</a></code>
- <code><a href="./src/resources/calendar-connections/meetings.ts">MeetingListResponse</a></code>

Methods:

- <code title="get /calendar_connections/{id}/meetings">client.calendarConnections.meetings.<a href="./src/resources/calendar-connections/meetings.ts">list</a>(id, { ...params }) -> MeetingListResponse</code>
- <code title="patch /calendar_connections/{id}/meetings/{meeting_id}">client.calendarConnections.meetings.<a href="./src/resources/calendar-connections/meetings.ts">update</a>(meetingID, { ...params }) -> MeetingUpdateResponse</code>

# MeetingBot

## Calendar

Types:

- <code><a href="./src/resources/meeting-bot/calendar.ts">CalendarRetrieveOAuthCallbackResponse</a></code>

Methods:

- <code title="get /meeting_bot/calendar/oauth_callback">client.meetingBot.calendar.<a href="./src/resources/meeting-bot/calendar.ts">retrieveOAuthCallback</a>({ ...params }) -> string</code>

# DNSServers

Types:

- <code><a href="./src/resources/dns-servers.ts">DNSForwardZone</a></code>
- <code><a href="./src/resources/dns-servers.ts">DNSServer</a></code>
- <code><a href="./src/resources/dns-servers.ts">DNSServerCreateResponse</a></code>
- <code><a href="./src/resources/dns-servers.ts">DNSServerRetrieveResponse</a></code>
- <code><a href="./src/resources/dns-servers.ts">DNSServerUpdateResponse</a></code>
- <code><a href="./src/resources/dns-servers.ts">DNSServerDeleteResponse</a></code>

Methods:

- <code title="get /dns_servers">client.dnsServers.<a href="./src/resources/dns-servers.ts">list</a>({ ...params }) -> DNSServersDefaultFlatPagination</code>
- <code title="post /dns_servers">client.dnsServers.<a href="./src/resources/dns-servers.ts">create</a>({ ...params }) -> DNSServerCreateResponse</code>
- <code title="delete /dns_servers/{id}">client.dnsServers.<a href="./src/resources/dns-servers.ts">delete</a>(id) -> DNSServerDeleteResponse</code>
- <code title="get /dns_servers/{id}">client.dnsServers.<a href="./src/resources/dns-servers.ts">retrieve</a>(id) -> DNSServerRetrieveResponse</code>
- <code title="patch /dns_servers/{id}">client.dnsServers.<a href="./src/resources/dns-servers.ts">update</a>(id, { ...params }) -> DNSServerUpdateResponse</code>

# Iam

Types:

- <code><a href="./src/resources/iam/iam.ts">IamDecision</a></code>
- <code><a href="./src/resources/iam/iam.ts">IamExplainResponse</a></code>
- <code><a href="./src/resources/iam/iam.ts">IamRetrieveAccessLogsResponse</a></code>
- <code><a href="./src/resources/iam/iam.ts">IamSimulateResponse</a></code>

Methods:

- <code title="get /iam/access_logs">client.iam.<a href="./src/resources/iam/iam.ts">retrieveAccessLogs</a>({ ...params }) -> IamRetrieveAccessLogsResponse</code>
- <code title="post /iam/explain">client.iam.<a href="./src/resources/iam/iam.ts">explain</a>({ ...params }) -> IamExplainResponse</code>
- <code title="post /iam/simulate">client.iam.<a href="./src/resources/iam/iam.ts">simulate</a>({ ...params }) -> IamSimulateResponse</code>

## Actions

Types:

- <code><a href="./src/resources/iam/actions.ts">IamAction</a></code>
- <code><a href="./src/resources/iam/actions.ts">IamPaginationMeta</a></code>
- <code><a href="./src/resources/iam/actions.ts">ActionRetrieveResponse</a></code>

Methods:

- <code title="get /iam/actions">client.iam.actions.<a href="./src/resources/iam/actions.ts">list</a>({ ...params }) -> IamActionsDefaultFlatPagination</code>
- <code title="get /iam/actions/{id}">client.iam.actions.<a href="./src/resources/iam/actions.ts">retrieve</a>(id) -> ActionRetrieveResponse</code>

## APIKeys

Types:

- <code><a href="./src/resources/iam/api-keys/api-keys.ts">IamAPIKey</a></code>
- <code><a href="./src/resources/iam/api-keys/api-keys.ts">IamAPIKeyResponse</a></code>

Methods:

- <code title="get /iam/api_keys">client.iam.apiKeys.<a href="./src/resources/iam/api-keys/api-keys.ts">list</a>({ ...params }) -> IamAPIKeysDefaultFlatPagination</code>
- <code title="delete /iam/api_keys/{id}">client.iam.apiKeys.<a href="./src/resources/iam/api-keys/api-keys.ts">delete</a>(id) -> IamAPIKeyResponse</code>

### Actions

Methods:

- <code title="post /iam/api_keys/{id}/actions/activate">client.iam.apiKeys.actions.<a href="./src/resources/iam/api-keys/actions.ts">activate</a>(id) -> IamAPIKeyResponse</code>
- <code title="post /iam/api_keys/{id}/actions/deactivate">client.iam.apiKeys.actions.<a href="./src/resources/iam/api-keys/actions.ts">deactivate</a>(id) -> IamAPIKeyResponse</code>

### Scopes

Types:

- <code><a href="./src/resources/iam/api-keys/scopes.ts">IamAPIKeyScope</a></code>
- <code><a href="./src/resources/iam/api-keys/scopes.ts">IamAPIKeyScopeResponse</a></code>

Methods:

- <code title="get /iam/api_keys/{id}/scopes">client.iam.apiKeys.scopes.<a href="./src/resources/iam/api-keys/scopes.ts">list</a>(id, { ...params }) -> IamAPIKeyScopesDefaultFlatPagination</code>
- <code title="post /iam/api_keys/{id}/scopes">client.iam.apiKeys.scopes.<a href="./src/resources/iam/api-keys/scopes.ts">create</a>(id, { ...params }) -> IamAPIKeyScopeResponse</code>
- <code title="delete /iam/api_keys/{id}/scopes/{scope_id}">client.iam.apiKeys.scopes.<a href="./src/resources/iam/api-keys/scopes.ts">delete</a>(scopeID, { ...params }) -> IamAPIKeyScopeResponse</code>
- <code title="put /iam/api_keys/{id}/scopes/{scope_id}">client.iam.apiKeys.scopes.<a href="./src/resources/iam/api-keys/scopes.ts">update</a>(scopeID, { ...params }) -> IamAPIKeyScopeResponse</code>

## Grants

Types:

- <code><a href="./src/resources/iam/grants.ts">IamGrant</a></code>
- <code><a href="./src/resources/iam/grants.ts">IamGrantResponse</a></code>

Methods:

- <code title="get /iam/grants">client.iam.grants.<a href="./src/resources/iam/grants.ts">list</a>({ ...params }) -> IamGrantsDefaultFlatPagination</code>
- <code title="post /iam/grants">client.iam.grants.<a href="./src/resources/iam/grants.ts">create</a>({ ...params }) -> IamGrantResponse</code>
- <code title="delete /iam/grants/{id}">client.iam.grants.<a href="./src/resources/iam/grants.ts">delete</a>(id) -> IamGrantResponse</code>

## Roles

Types:

- <code><a href="./src/resources/iam/roles/roles.ts">IamRole</a></code>
- <code><a href="./src/resources/iam/roles/roles.ts">IamRoleResponse</a></code>

Methods:

- <code title="get /iam/roles">client.iam.roles.<a href="./src/resources/iam/roles/roles.ts">list</a>({ ...params }) -> IamRolesDefaultFlatPagination</code>
- <code title="post /iam/roles">client.iam.roles.<a href="./src/resources/iam/roles/roles.ts">create</a>({ ...params }) -> IamRoleResponse</code>
- <code title="delete /iam/roles/{id}">client.iam.roles.<a href="./src/resources/iam/roles/roles.ts">delete</a>(id) -> IamRoleResponse</code>
- <code title="get /iam/roles/{id}">client.iam.roles.<a href="./src/resources/iam/roles/roles.ts">retrieve</a>(id) -> IamRoleResponse</code>
- <code title="patch /iam/roles/{id}">client.iam.roles.<a href="./src/resources/iam/roles/roles.ts">update</a>(id, { ...params }) -> IamRoleResponse</code>

### Statements

Types:

- <code><a href="./src/resources/iam/roles/statements.ts">IamRoleStatement</a></code>
- <code><a href="./src/resources/iam/roles/statements.ts">IamRoleStatementConditions</a></code>
- <code><a href="./src/resources/iam/roles/statements.ts">IamRoleStatementResponse</a></code>

Methods:

- <code title="get /iam/roles/{role_id}/statements">client.iam.roles.statements.<a href="./src/resources/iam/roles/statements.ts">list</a>(roleID, { ...params }) -> IamRoleStatementsDefaultFlatPagination</code>
- <code title="post /iam/roles/{role_id}/statements">client.iam.roles.statements.<a href="./src/resources/iam/roles/statements.ts">create</a>(roleID, { ...params }) -> IamRoleStatementResponse</code>
- <code title="delete /iam/roles/{role_id}/statements/{statement_id}">client.iam.roles.statements.<a href="./src/resources/iam/roles/statements.ts">delete</a>(statementID, { ...params }) -> IamRoleStatementResponse</code>
- <code title="put /iam/roles/{role_id}/statements/{statement_id}">client.iam.roles.statements.<a href="./src/resources/iam/roles/statements.ts">update</a>(statementID, { ...params }) -> IamRoleStatementResponse</code>

## ServiceAccounts

Types:

- <code><a href="./src/resources/iam/service-accounts/service-accounts.ts">IamServiceAccount</a></code>
- <code><a href="./src/resources/iam/service-accounts/service-accounts.ts">IamServiceAccountResponse</a></code>

Methods:

- <code title="get /iam/service_accounts">client.iam.serviceAccounts.<a href="./src/resources/iam/service-accounts/service-accounts.ts">list</a>({ ...params }) -> IamServiceAccountsDefaultFlatPagination</code>
- <code title="post /iam/service_accounts">client.iam.serviceAccounts.<a href="./src/resources/iam/service-accounts/service-accounts.ts">create</a>({ ...params }) -> IamServiceAccountResponse</code>
- <code title="delete /iam/service_accounts/{id}">client.iam.serviceAccounts.<a href="./src/resources/iam/service-accounts/service-accounts.ts">delete</a>(id) -> IamServiceAccountResponse</code>
- <code title="get /iam/service_accounts/{id}">client.iam.serviceAccounts.<a href="./src/resources/iam/service-accounts/service-accounts.ts">retrieve</a>(id) -> IamServiceAccountResponse</code>
- <code title="patch /iam/service_accounts/{id}">client.iam.serviceAccounts.<a href="./src/resources/iam/service-accounts/service-accounts.ts">update</a>(id, { ...params }) -> IamServiceAccountResponse</code>

### Actions

Methods:

- <code title="post /iam/service_accounts/{id}/actions/disable">client.iam.serviceAccounts.actions.<a href="./src/resources/iam/service-accounts/actions.ts">disable</a>(id) -> IamServiceAccountResponse</code>
- <code title="post /iam/service_accounts/{id}/actions/enable">client.iam.serviceAccounts.actions.<a href="./src/resources/iam/service-accounts/actions.ts">enable</a>(id) -> IamServiceAccountResponse</code>

### Tokens

Types:

- <code><a href="./src/resources/iam/service-accounts/tokens/tokens.ts">IamServiceAccountToken</a></code>
- <code><a href="./src/resources/iam/service-accounts/tokens/tokens.ts">IamServiceAccountTokenResponse</a></code>
- <code><a href="./src/resources/iam/service-accounts/tokens/tokens.ts">TokenCreateResponse</a></code>

Methods:

- <code title="get /iam/service_accounts/{id}/tokens">client.iam.serviceAccounts.tokens.<a href="./src/resources/iam/service-accounts/tokens/tokens.ts">list</a>(id, { ...params }) -> IamServiceAccountTokensDefaultFlatPagination</code>
- <code title="post /iam/service_accounts/{id}/tokens">client.iam.serviceAccounts.tokens.<a href="./src/resources/iam/service-accounts/tokens/tokens.ts">create</a>(id, { ...params }) -> TokenCreateResponse</code>
- <code title="delete /iam/service_accounts/{id}/tokens/{token_id}">client.iam.serviceAccounts.tokens.<a href="./src/resources/iam/service-accounts/tokens/tokens.ts">delete</a>(tokenID, { ...params }) -> IamServiceAccountTokenResponse</code>
- <code title="get /iam/service_accounts/{id}/tokens/{token_id}">client.iam.serviceAccounts.tokens.<a href="./src/resources/iam/service-accounts/tokens/tokens.ts">retrieve</a>(tokenID, { ...params }) -> IamServiceAccountTokenResponse</code>
- <code title="patch /iam/service_accounts/{id}/tokens/{token_id}">client.iam.serviceAccounts.tokens.<a href="./src/resources/iam/service-accounts/tokens/tokens.ts">update</a>(tokenID, { ...params }) -> IamServiceAccountTokenResponse</code>

#### Actions

Methods:

- <code title="post /iam/service_accounts/{id}/tokens/{token_id}/actions/activate">client.iam.serviceAccounts.tokens.actions.<a href="./src/resources/iam/service-accounts/tokens/actions.ts">activate</a>(tokenID, { ...params }) -> IamServiceAccountTokenResponse</code>
- <code title="post /iam/service_accounts/{id}/tokens/{token_id}/actions/deactivate">client.iam.serviceAccounts.tokens.actions.<a href="./src/resources/iam/service-accounts/tokens/actions.ts">deactivate</a>(tokenID, { ...params }) -> IamServiceAccountTokenResponse</code>

### FederatedCredentials

Types:

- <code><a href="./src/resources/iam/service-accounts/federated-credentials.ts">IamServiceAccountFederatedCredential</a></code>
- <code><a href="./src/resources/iam/service-accounts/federated-credentials.ts">IamServiceAccountFederatedCredentialGitHubParams</a></code>
- <code><a href="./src/resources/iam/service-accounts/federated-credentials.ts">IamServiceAccountFederatedCredentialResponse</a></code>

Methods:

- <code title="get /iam/service_accounts/{id}/federated_credentials">client.iam.serviceAccounts.federatedCredentials.<a href="./src/resources/iam/service-accounts/federated-credentials.ts">list</a>(id, { ...params }) -> IamServiceAccountFederatedCredentialsDefaultFlatPagination</code>
- <code title="post /iam/service_accounts/{id}/federated_credentials">client.iam.serviceAccounts.federatedCredentials.<a href="./src/resources/iam/service-accounts/federated-credentials.ts">create</a>(id, { ...params }) -> IamServiceAccountFederatedCredentialResponse</code>
- <code title="delete /iam/service_accounts/{id}/federated_credentials/{credential_id}">client.iam.serviceAccounts.federatedCredentials.<a href="./src/resources/iam/service-accounts/federated-credentials.ts">delete</a>(credentialID, { ...params }) -> IamServiceAccountFederatedCredentialResponse</code>

## Settings

Types:

- <code><a href="./src/resources/iam/settings/settings.ts">IamServiceAccountTokenRules</a></code>
- <code><a href="./src/resources/iam/settings/settings.ts">IamSettings</a></code>
- <code><a href="./src/resources/iam/settings/settings.ts">IamSettingsResponse</a></code>
- <code><a href="./src/resources/iam/settings/settings.ts">IamV2APIKeyRules</a></code>

Methods:

- <code title="get /iam/settings">client.iam.settings.<a href="./src/resources/iam/settings/settings.ts">list</a>() -> IamSettingsResponse</code>
- <code title="patch /iam/settings">client.iam.settings.<a href="./src/resources/iam/settings/settings.ts">patchAll</a>({ ...params }) -> IamSettingsResponse</code>

### Actions

Types:

- <code><a href="./src/resources/iam/settings/actions.ts">IamError</a></code>
- <code><a href="./src/resources/iam/settings/actions.ts">ActionApplyTemplateResponse</a></code>

Methods:

- <code title="post /iam/settings/actions/apply_template">client.iam.settings.actions.<a href="./src/resources/iam/settings/actions.ts">applyTemplate</a>({ ...params }) -> ActionApplyTemplateResponse</code>

## Guardrail

Methods:

- <code title="delete /iam/guardrail">client.iam.guardrail.<a href="./src/resources/iam/guardrail/guardrail.ts">deleteAll</a>() -> void</code>

### Statements

Types:

- <code><a href="./src/resources/iam/guardrail/statements.ts">IamGuardrailStatement</a></code>
- <code><a href="./src/resources/iam/guardrail/statements.ts">IamGuardrailStatementConditions</a></code>
- <code><a href="./src/resources/iam/guardrail/statements.ts">IamGuardrailStatementResponse</a></code>

Methods:

- <code title="get /iam/guardrail/statements">client.iam.guardrail.statements.<a href="./src/resources/iam/guardrail/statements.ts">list</a>({ ...params }) -> IamGuardrailStatementsDefaultFlatPagination</code>
- <code title="post /iam/guardrail/statements">client.iam.guardrail.statements.<a href="./src/resources/iam/guardrail/statements.ts">create</a>({ ...params }) -> IamGuardrailStatementResponse</code>
- <code title="delete /iam/guardrail/statements/{statement_id}">client.iam.guardrail.statements.<a href="./src/resources/iam/guardrail/statements.ts">delete</a>(statementID) -> IamGuardrailStatementResponse</code>
- <code title="put /iam/guardrail/statements/{statement_id}">client.iam.guardrail.statements.<a href="./src/resources/iam/guardrail/statements.ts">update</a>(statementID, { ...params }) -> IamGuardrailStatementResponse</code>

# SttIntegrations

Types:

- <code><a href="./src/resources/stt-integrations.ts">CommunitySttEngine</a></code>
- <code><a href="./src/resources/stt-integrations.ts">CommunitySttEngineListMeta</a></code>
- <code><a href="./src/resources/stt-integrations.ts">CommunitySttEngineModel</a></code>
- <code><a href="./src/resources/stt-integrations.ts">CommunitySttEngineStatus</a></code>
- <code><a href="./src/resources/stt-integrations.ts">CommunitySttEngineVisibility</a></code>
- <code><a href="./src/resources/stt-integrations.ts">UpdateCommunitySttEngineRequest</a></code>
- <code><a href="./src/resources/stt-integrations.ts">SttIntegrationListResponse</a></code>
- <code><a href="./src/resources/stt-integrations.ts">SttIntegrationRetrieveDiscoverableResponse</a></code>

Methods:

- <code title="get /stt_integrations">client.sttIntegrations.<a href="./src/resources/stt-integrations.ts">list</a>({ ...params }) -> SttIntegrationListResponse</code>
- <code title="post /stt_integrations">client.sttIntegrations.<a href="./src/resources/stt-integrations.ts">create</a>({ ...params }) -> CommunitySttEngine</code>
- <code title="get /stt_integrations/discoverable">client.sttIntegrations.<a href="./src/resources/stt-integrations.ts">retrieveDiscoverable</a>({ ...params }) -> SttIntegrationRetrieveDiscoverableResponse</code>
- <code title="delete /stt_integrations/{id}">client.sttIntegrations.<a href="./src/resources/stt-integrations.ts">delete</a>(id) -> void</code>
- <code title="get /stt_integrations/{id}">client.sttIntegrations.<a href="./src/resources/stt-integrations.ts">retrieve</a>(id) -> CommunitySttEngine</code>
- <code title="patch /stt_integrations/{id}">client.sttIntegrations.<a href="./src/resources/stt-integrations.ts">update</a>(id, { ...params }) -> CommunitySttEngine</code>
- <code title="put /stt_integrations/{id}">client.sttIntegrations.<a href="./src/resources/stt-integrations.ts">replace</a>(id, { ...params }) -> CommunitySttEngine</code>
- <code title="post /stt_integrations/{id}/disable">client.sttIntegrations.<a href="./src/resources/stt-integrations.ts">disable</a>(id) -> CommunitySttEngine</code>
- <code title="post /stt_integrations/{id}/enable">client.sttIntegrations.<a href="./src/resources/stt-integrations.ts">enable</a>(id) -> CommunitySttEngine</code>

# AudioWatermarkDetections

Types:

- <code><a href="./src/resources/audio-watermark-detections.ts">AudioWatermarkDetectionCreateResponse</a></code>

Methods:

- <code title="post /audio_watermark_detections">client.audioWatermarkDetections.<a href="./src/resources/audio-watermark-detections.ts">create</a>({ ...params }) -> AudioWatermarkDetectionCreateResponse</code>

# AgentRepos

Types:

- <code><a href="./src/resources/agent-repos/agent-repos.ts">Envelope</a></code>
- <code><a href="./src/resources/agent-repos/agent-repos.ts">AgentRepoRetrieveEventsResponse</a></code>

Methods:

- <code title="get /agent_repos/events">client.agentRepos.<a href="./src/resources/agent-repos/agent-repos.ts">retrieveEvents</a>({ ...params }) -> AgentRepoRetrieveEventsResponse</code>

## Maintenance

Types:

- <code><a href="./src/resources/agent-repos/maintenance.ts">MaintenanceSweepResponse</a></code>

Methods:

- <code title="post /agent_repos/maintenance/sweep">client.agentRepos.maintenance.<a href="./src/resources/agent-repos/maintenance.ts">sweep</a>() -> MaintenanceSweepResponse</code>

## Namespaces

Types:

- <code><a href="./src/resources/agent-repos/namespaces/namespaces.ts">NamespaceCreateResponse</a></code>
- <code><a href="./src/resources/agent-repos/namespaces/namespaces.ts">NamespaceRetrieveResponse</a></code>
- <code><a href="./src/resources/agent-repos/namespaces/namespaces.ts">NamespaceListResponse</a></code>

Methods:

- <code title="get /agent_repos/namespaces">client.agentRepos.namespaces.<a href="./src/resources/agent-repos/namespaces/namespaces.ts">list</a>({ ...params }) -> NamespaceListResponse</code>
- <code title="post /agent_repos/namespaces">client.agentRepos.namespaces.<a href="./src/resources/agent-repos/namespaces/namespaces.ts">create</a>({ ...params }) -> NamespaceCreateResponse</code>
- <code title="delete /agent_repos/namespaces/{namespace}">client.agentRepos.namespaces.<a href="./src/resources/agent-repos/namespaces/namespaces.ts">delete</a>(namespace) -> void</code>
- <code title="get /agent_repos/namespaces/{namespace}">client.agentRepos.namespaces.<a href="./src/resources/agent-repos/namespaces/namespaces.ts">retrieve</a>(namespace) -> NamespaceRetrieveResponse</code>

### Repos

Types:

- <code><a href="./src/resources/agent-repos/namespaces/repos/repos.ts">RepoCreateResponse</a></code>
- <code><a href="./src/resources/agent-repos/namespaces/repos/repos.ts">RepoRetrieveResponse</a></code>
- <code><a href="./src/resources/agent-repos/namespaces/repos/repos.ts">RepoUpdateResponse</a></code>
- <code><a href="./src/resources/agent-repos/namespaces/repos/repos.ts">RepoListResponse</a></code>
- <code><a href="./src/resources/agent-repos/namespaces/repos/repos.ts">RepoDeleteResponse</a></code>
- <code><a href="./src/resources/agent-repos/namespaces/repos/repos.ts">RepoCommitsResponse</a></code>
- <code><a href="./src/resources/agent-repos/namespaces/repos/repos.ts">RepoCompactResponse</a></code>
- <code><a href="./src/resources/agent-repos/namespaces/repos/repos.ts">RepoForkResponse</a></code>
- <code><a href="./src/resources/agent-repos/namespaces/repos/repos.ts">RepoImportResponse</a></code>
- <code><a href="./src/resources/agent-repos/namespaces/repos/repos.ts">RepoRetrieveGetResponse</a></code>
- <code><a href="./src/resources/agent-repos/namespaces/repos/repos.ts">RepoRetrieveGet3Response</a></code>
- <code><a href="./src/resources/agent-repos/namespaces/repos/repos.ts">RepoRetrieveLogResponse</a></code>
- <code><a href="./src/resources/agent-repos/namespaces/repos/repos.ts">RepoRetrieveRefsResponse</a></code>
- <code><a href="./src/resources/agent-repos/namespaces/repos/repos.ts">RepoRetrieveTokensResponse</a></code>

Methods:

- <code title="get /agent_repos/namespaces/{namespace}/repos">client.agentRepos.namespaces.repos.<a href="./src/resources/agent-repos/namespaces/repos/repos.ts">list</a>(namespace, { ...params }) -> RepoListResponse</code>
- <code title="post /agent_repos/namespaces/{namespace}/repos">client.agentRepos.namespaces.repos.<a href="./src/resources/agent-repos/namespaces/repos/repos.ts">create</a>(namespace, { ...params }) -> RepoCreateResponse</code>
- <code title="delete /agent_repos/namespaces/{namespace}/repos/{name}">client.agentRepos.namespaces.repos.<a href="./src/resources/agent-repos/namespaces/repos/repos.ts">delete</a>(name, { ...params }) -> RepoDeleteResponse</code>
- <code title="get /agent_repos/namespaces/{namespace}/repos/{name}">client.agentRepos.namespaces.repos.<a href="./src/resources/agent-repos/namespaces/repos/repos.ts">retrieve</a>(name, { ...params }) -> RepoRetrieveResponse</code>
- <code title="patch /agent_repos/namespaces/{namespace}/repos/{name}">client.agentRepos.namespaces.repos.<a href="./src/resources/agent-repos/namespaces/repos/repos.ts">update</a>(name, { ...params }) -> RepoUpdateResponse</code>
- <code title="get /agent_repos/namespaces/{namespace}/repos/{name}/blob/{hash}">client.agentRepos.namespaces.repos.<a href="./src/resources/agent-repos/namespaces/repos/repos.ts">retrieveBlob</a>(hash, { ...params }) -> Response</code>
- <code title="get /agent_repos/namespaces/{namespace}/repos/{name}/commit/{hash}">client.agentRepos.namespaces.repos.<a href="./src/resources/agent-repos/namespaces/repos/repos.ts">retrieveGet</a>(hash, { ...params }) -> RepoRetrieveGetResponse</code>
- <code title="post /agent_repos/namespaces/{namespace}/repos/{name}/commits">client.agentRepos.namespaces.repos.<a href="./src/resources/agent-repos/namespaces/repos/repos.ts">commits</a>(name, { ...params }) -> RepoCommitsResponse</code>
- <code title="post /agent_repos/namespaces/{namespace}/repos/{name}/compact">client.agentRepos.namespaces.repos.<a href="./src/resources/agent-repos/namespaces/repos/repos.ts">compact</a>(name, { ...params }) -> RepoCompactResponse</code>
- <code title="get /agent_repos/namespaces/{namespace}/repos/{name}/file">client.agentRepos.namespaces.repos.<a href="./src/resources/agent-repos/namespaces/repos/repos.ts">retrieveFile</a>(name, { ...params }) -> Response</code>
- <code title="post /agent_repos/namespaces/{namespace}/repos/{name}/fork">client.agentRepos.namespaces.repos.<a href="./src/resources/agent-repos/namespaces/repos/repos.ts">fork</a>(name, { ...params }) -> RepoForkResponse</code>
- <code title="post /agent_repos/namespaces/{namespace}/repos/{name}/import">client.agentRepos.namespaces.repos.<a href="./src/resources/agent-repos/namespaces/repos/repos.ts">import</a>(name, { ...params }) -> RepoImportResponse</code>
- <code title="get /agent_repos/namespaces/{namespace}/repos/{name}/log">client.agentRepos.namespaces.repos.<a href="./src/resources/agent-repos/namespaces/repos/repos.ts">retrieveLog</a>(name, { ...params }) -> RepoRetrieveLogResponse</code>
- <code title="get /agent_repos/namespaces/{namespace}/repos/{name}/raw/{ref}/{path}">client.agentRepos.namespaces.repos.<a href="./src/resources/agent-repos/namespaces/repos/repos.ts">retrieveRaw</a>(name, { ...params }) -> Response</code>
- <code title="get /agent_repos/namespaces/{namespace}/repos/{name}/refs">client.agentRepos.namespaces.repos.<a href="./src/resources/agent-repos/namespaces/repos/repos.ts">retrieveRefs</a>(name, { ...params }) -> RepoRetrieveRefsResponse</code>
- <code title="get /agent_repos/namespaces/{namespace}/repos/{name}/tokens">client.agentRepos.namespaces.repos.<a href="./src/resources/agent-repos/namespaces/repos/repos.ts">retrieveTokens</a>(name, { ...params }) -> RepoRetrieveTokensResponse</code>
- <code title="get /agent_repos/namespaces/{namespace}/repos/{name}/tree/{hash}">client.agentRepos.namespaces.repos.<a href="./src/resources/agent-repos/namespaces/repos/repos.ts">retrieveGet3</a>(hash, { ...params }) -> RepoRetrieveGet3Response</code>

#### Branches

Types:

- <code><a href="./src/resources/agent-repos/namespaces/repos/branches.ts">BranchCreateResponse</a></code>

Methods:

- <code title="post /agent_repos/namespaces/{namespace}/repos/{name}/branches">client.agentRepos.namespaces.repos.branches.<a href="./src/resources/agent-repos/namespaces/repos/branches.ts">create</a>(name, { ...params }) -> BranchCreateResponse</code>
- <code title="delete /agent_repos/namespaces/{namespace}/repos/{name}/branches/{branch}">client.agentRepos.namespaces.repos.branches.<a href="./src/resources/agent-repos/namespaces/repos/branches.ts">delete</a>(branch, { ...params }) -> void</code>

### Tokens

Types:

- <code><a href="./src/resources/agent-repos/namespaces/tokens.ts">TokenCreateResponse</a></code>
- <code><a href="./src/resources/agent-repos/namespaces/tokens.ts">TokenDeleteResponse</a></code>

Methods:

- <code title="post /agent_repos/namespaces/{namespace}/tokens">client.agentRepos.namespaces.tokens.<a href="./src/resources/agent-repos/namespaces/tokens.ts">create</a>(namespace, { ...params }) -> TokenCreateResponse</code>
- <code title="delete /agent_repos/namespaces/{namespace}/tokens/{id}">client.agentRepos.namespaces.tokens.<a href="./src/resources/agent-repos/namespaces/tokens.ts">delete</a>(id, { ...params }) -> TokenDeleteResponse</code>

## Storage

Types:

- <code><a href="./src/resources/agent-repos/storage.ts">StorageCreateResponse</a></code>
- <code><a href="./src/resources/agent-repos/storage.ts">StorageListResponse</a></code>

Methods:

- <code title="delete /agent_repos/storage">client.agentRepos.storage.<a href="./src/resources/agent-repos/storage.ts">deleteAll</a>() -> void</code>
- <code title="get /agent_repos/storage">client.agentRepos.storage.<a href="./src/resources/agent-repos/storage.ts">list</a>() -> StorageListResponse</code>
- <code title="put /agent_repos/storage">client.agentRepos.storage.<a href="./src/resources/agent-repos/storage.ts">create</a>({ ...params }) -> StorageCreateResponse</code>

## Usage

Types:

- <code><a href="./src/resources/agent-repos/usage.ts">UsageListResponse</a></code>
- <code><a href="./src/resources/agent-repos/usage.ts">UsageRetrieveOperationsResponse</a></code>

Methods:

- <code title="get /agent_repos/usage">client.agentRepos.usage.<a href="./src/resources/agent-repos/usage.ts">list</a>() -> UsageListResponse</code>
- <code title="get /agent_repos/usage/operations">client.agentRepos.usage.<a href="./src/resources/agent-repos/usage.ts">retrieveOperations</a>({ ...params }) -> UsageRetrieveOperationsResponse</code>

## Webhook

Types:

- <code><a href="./src/resources/agent-repos/webhook.ts">WebhookCreateResponse</a></code>
- <code><a href="./src/resources/agent-repos/webhook.ts">WebhookListResponse</a></code>
- <code><a href="./src/resources/agent-repos/webhook.ts">WebhookDeliverResponse</a></code>

Methods:

- <code title="delete /agent_repos/webhook">client.agentRepos.webhook.<a href="./src/resources/agent-repos/webhook.ts">deleteAll</a>() -> void</code>
- <code title="get /agent_repos/webhook">client.agentRepos.webhook.<a href="./src/resources/agent-repos/webhook.ts">list</a>() -> WebhookListResponse</code>
- <code title="put /agent_repos/webhook">client.agentRepos.webhook.<a href="./src/resources/agent-repos/webhook.ts">create</a>({ ...params }) -> WebhookCreateResponse</code>
- <code title="post /agent_repos/webhook/deliver">client.agentRepos.webhook.<a href="./src/resources/agent-repos/webhook.ts">deliver</a>() -> WebhookDeliverResponse</code>

# MeetingBotLoginGroups

Types:

- <code><a href="./src/resources/meeting-bot-login-groups/meeting-bot-login-groups.ts">MeetingBotLoginGroup</a></code>
- <code><a href="./src/resources/meeting-bot-login-groups/meeting-bot-login-groups.ts">MeetingBotLoginGroupResponse</a></code>
- <code><a href="./src/resources/meeting-bot-login-groups/meeting-bot-login-groups.ts">MeetingBotLoginGroupListResponse</a></code>

Methods:

- <code title="get /meeting_bot_login_groups">client.meetingBotLoginGroups.<a href="./src/resources/meeting-bot-login-groups/meeting-bot-login-groups.ts">list</a>() -> MeetingBotLoginGroupListResponse</code>
- <code title="post /meeting_bot_login_groups">client.meetingBotLoginGroups.<a href="./src/resources/meeting-bot-login-groups/meeting-bot-login-groups.ts">create</a>({ ...params }) -> MeetingBotLoginGroupResponse</code>
- <code title="delete /meeting_bot_login_groups/{id}">client.meetingBotLoginGroups.<a href="./src/resources/meeting-bot-login-groups/meeting-bot-login-groups.ts">delete</a>(id) -> void</code>
- <code title="get /meeting_bot_login_groups/{id}">client.meetingBotLoginGroups.<a href="./src/resources/meeting-bot-login-groups/meeting-bot-login-groups.ts">retrieve</a>(id) -> MeetingBotLoginGroupResponse</code>

## Logins

Types:

- <code><a href="./src/resources/meeting-bot-login-groups/logins.ts">MeetingBotLogin</a></code>
- <code><a href="./src/resources/meeting-bot-login-groups/logins.ts">LoginCreateResponse</a></code>

Methods:

- <code title="post /meeting_bot_login_groups/{id}/logins">client.meetingBotLoginGroups.logins.<a href="./src/resources/meeting-bot-login-groups/logins.ts">create</a>(id, { ...params }) -> LoginCreateResponse</code>
- <code title="delete /meeting_bot_login_groups/{id}/logins/{login_id}">client.meetingBotLoginGroups.logins.<a href="./src/resources/meeting-bot-login-groups/logins.ts">delete</a>(loginID, { ...params }) -> void</code>

# VoiceSamples

Types:

- <code><a href="./src/resources/voice-samples.ts">VoiceSampleData</a></code>
- <code><a href="./src/resources/voice-samples.ts">VoiceSampleResponse</a></code>
- <code><a href="./src/resources/voice-samples.ts">VoiceSampleRetrieveReferenceResponse</a></code>

Methods:

- <code title="get /voice_samples">client.voiceSamples.<a href="./src/resources/voice-samples.ts">list</a>({ ...params }) -> VoiceSampleDataDefaultFlatPagination</code>
- <code title="post /voice_samples">client.voiceSamples.<a href="./src/resources/voice-samples.ts">create</a>({ ...params }) -> VoiceSampleResponse</code>
- <code title="post /voice_samples/from_clone">client.voiceSamples.<a href="./src/resources/voice-samples.ts">fromClone</a>({ ...params }) -> VoiceSampleResponse</code>
- <code title="delete /voice_samples/{id}">client.voiceSamples.<a href="./src/resources/voice-samples.ts">delete</a>(id) -> void</code>
- <code title="get /voice_samples/{id}">client.voiceSamples.<a href="./src/resources/voice-samples.ts">retrieve</a>(id) -> VoiceSampleResponse</code>
- <code title="get /voice_samples/{id}/audio">client.voiceSamples.<a href="./src/resources/voice-samples.ts">retrieveAudio</a>(id, { ...params }) -> Response</code>
- <code title="get /voice_samples/{id}/reference">client.voiceSamples.<a href="./src/resources/voice-samples.ts">retrieveReference</a>(id, { ...params }) -> VoiceSampleRetrieveReferenceResponse</code>
