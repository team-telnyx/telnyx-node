// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../../core/resource';
import * as RunsAPI from './runs';
import {
  RunListParams,
  RunRetrieveParams,
  RunTriggerParams,
  Runs,
  TestRunDetailResult,
  TestRunResponse,
  TestRunResponsesDefaultFlatPagination,
  TestStatus,
} from './runs';
import * as TestSuitesAPI from './test-suites/test-suites';
import { TestSuiteListResponse, TestSuites } from './test-suites/test-suites';
import { APIPromise } from '../../../../core/api-promise';
import {
  DefaultFlatPagination,
  type DefaultFlatPaginationParams,
  PagePromise,
} from '../../../../core/pagination';
import { buildHeaders } from '../../../../internal/headers';
import { RequestOptions } from '../../../../internal/request-options';
import { path } from '../../../../internal/utils/path';

/**
 * Configure AI assistant specifications
 */
export class Tests extends APIResource {
  testSuites: TestSuitesAPI.TestSuites = new TestSuitesAPI.TestSuites(this._client);
  runs: RunsAPI.Runs = new RunsAPI.Runs(this._client);

  /**
   * Retrieves a paginated list of assistant tests with optional filtering
   * capabilities
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const assistantTest of client.ai.assistants.tests.list()) {
   *   // ...
   * }
   * ```
   */
  list(
    query: TestListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<AssistantTestsDefaultFlatPagination, AssistantTest> {
    return this._client.getAPIList('/ai/assistants/tests', DefaultFlatPagination<AssistantTest>, {
      query,
      ...options,
    });
  }

  /**
   * Creates a comprehensive test configuration for evaluating AI assistant
   * performance
   *
   * @example
   * ```ts
   * const assistantTest =
   *   await client.ai.assistants.tests.create({
   *     destination: '550e8400-e29b-41d4-a716-446655440000',
   *     instructions:
   *       'Act as a frustrated customer who received a damaged product. Ask for a refund and escalate if not satisfied with the initial response.',
   *     name: 'Customer Support Bot Test',
   *     rubric: [
   *       {
   *         criteria: 'Assistant responds within 30 seconds',
   *         name: 'Response Time',
   *       },
   *       {
   *         criteria: 'Provides correct product information',
   *         name: 'Accuracy',
   *       },
   *     ],
   *   });
   * ```
   */
  create(params: TestCreateParams, options?: RequestOptions): APIPromise<AssistantTest> {
    const { 'Idempotency-Key': idempotencyKey, ...body } = params;
    return this._client.post('/ai/assistants/tests', {
      body,
      ...options,
      headers: buildHeaders([
        { ...(idempotencyKey != null ? { 'Idempotency-Key': idempotencyKey } : undefined) },
        options?.headers,
      ]),
    });
  }

  /**
   * Permanently removes an assistant test and all associated data
   *
   * @example
   * ```ts
   * await client.ai.assistants.tests.delete('test_id');
   * ```
   */
  delete(testID: string, options?: RequestOptions): APIPromise<void> {
    return this._client.delete(path`/ai/assistants/tests/${testID}`, {
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }

  /**
   * Retrieves detailed information about a specific assistant test
   *
   * @example
   * ```ts
   * const assistantTest =
   *   await client.ai.assistants.tests.retrieve('test_id');
   * ```
   */
  retrieve(testID: string, options?: RequestOptions): APIPromise<AssistantTest> {
    return this._client.get(path`/ai/assistants/tests/${testID}`, options);
  }

  /**
   * Updates an existing assistant test configuration with new settings
   *
   * @example
   * ```ts
   * const assistantTest =
   *   await client.ai.assistants.tests.update('test_id', {
   *     description: 'Description',
   *     destination: 'Destination',
   *     instructions: 'Instructions',
   *     max_duration_seconds: 30,
   *     name: 'Name',
   *     rubric: [{ name: 'string', criteria: 'string' }],
   *     telnyx_conversation_channel: 'phone_call',
   *     test_suite: 'Test Suite',
   *   });
   * ```
   */
  update(testID: string, body: TestUpdateParams, options?: RequestOptions): APIPromise<AssistantTest> {
    return this._client.put(path`/ai/assistants/tests/${testID}`, { body, ...options });
  }
}

export type AssistantTestsDefaultFlatPagination = DefaultFlatPagination<AssistantTest>;

/**
 * Response model containing complete assistant test information.
 *
 * Returns all test configuration details including evaluation criteria,
 * scheduling, and metadata. Used when retrieving individual tests or after
 * creating/updating tests.
 */
export interface AssistantTest {
  /**
   * Timestamp when the test was created.
   */
  created_at: string;

  /**
   * Human-readable name of the test.
   */
  name: string;

  /**
   * Evaluation criteria used to assess test performance.
   */
  rubric: Array<AssistantTest.Rubric>;

  /**
   * Communication channel used for test execution.
   */
  telnyx_conversation_channel: TelnyxConversationChannel;

  /**
   * Unique identifier for the assistant test.
   */
  test_id: string;

  /**
   * Detailed description of the test's purpose and scope.
   */
  description?: string;

  /**
   * Target destination for test conversations.
   */
  destination?: string;

  /**
   * Detailed test scenario instructions and objectives.
   */
  instructions?: string;

  /**
   * Maximum allowed duration for test execution in seconds.
   */
  max_duration_seconds?: number;

  /**
   * Test suite grouping for organizational purposes.
   */
  test_suite?: string;
}

export namespace AssistantTest {
  export interface Rubric {
    /**
     * Specific guidance on how to assess the assistant’s performance for this rubric
     * item.
     */
    criteria: string;

    /**
     * Label for the evaluation criterion, e.g., Empathy, Accuracy, Clarity.
     */
    name: string;
  }
}

export type TelnyxConversationChannel = 'phone_call' | 'web_call' | 'sms_chat' | 'web_chat';

export interface TestListParams extends DefaultFlatPaginationParams {
  /**
   * Filter tests by destination (phone number, webhook URL, etc.)
   */
  destination?: string;

  /**
   * Filter tests by communication channel (e.g., 'web_chat', 'sms')
   */
  telnyx_conversation_channel?: string;

  /**
   * Filter tests by test suite name
   */
  test_suite?: string;
}

export interface TestCreateParams {
  /**
   * Body param: The target destination for the test conversation. Use the assistant
   * ID for `web_chat` (the default channel), or an E.164 phone number for
   * `phone_call`.
   */
  destination: string;

  /**
   * Body param: Detailed instructions that define the test scenario and what the
   * assistant should accomplish. This guides the test execution and evaluation.
   */
  instructions: string;

  /**
   * Body param: A descriptive name for the assistant test. This will be used to
   * identify the test in the UI and reports.
   */
  name: string;

  /**
   * Body param: Evaluation criteria used to assess the assistant's performance. Each
   * rubric item contains a name and specific criteria for evaluation.
   */
  rubric: Array<TestCreateParams.Rubric>;

  /**
   * Body param: Optional detailed description of what this test evaluates and its
   * purpose. Helps team members understand the test's objectives.
   */
  description?: string;

  /**
   * Body param: Maximum duration in seconds that the test conversation should run
   * before timing out. If not specified, uses system default timeout.
   */
  max_duration_seconds?: number;

  /**
   * Body param: The communication channel through which the test will be conducted.
   * Determines how the assistant will receive and respond to test messages.
   */
  telnyx_conversation_channel?: TelnyxConversationChannel;

  /**
   * Body param: Optional test suite name to group related tests together. Useful for
   * organizing tests by feature, team, or release cycle.
   */
  test_suite?: string;

  /**
   * Header param: Optional opaque, unquoted key for safely retrying the same logical
   * request. Keys must contain 1 to 255 letters, numbers, hyphens, or underscores.
   * Generate a unique UUID v4 for each operation and reuse it only when retrying
   * that operation with the same request. Invalid headers—including duplicate,
   * empty, malformed, or overlong values—return 400 with error code 10015. A request
   * already in progress with the same key returns 409; reusing the key with a
   * different request returns 422. Only successful responses are replayed, for up to
   * 24 hours. Do not include sensitive data in the key.
   */
  'Idempotency-Key'?: string;
}

export namespace TestCreateParams {
  export interface Rubric {
    /**
     * Specific guidance on how to assess the assistant’s performance for this rubric
     * item.
     */
    criteria: string;

    /**
     * Label for the evaluation criterion, e.g., Empathy, Accuracy, Clarity.
     */
    name: string;
  }
}

export interface TestUpdateParams {
  /**
   * Updated description of the test's purpose and evaluation criteria.
   */
  description?: string;

  /**
   * Updated target destination for test conversations.
   */
  destination?: string;

  /**
   * Updated test scenario instructions and objectives.
   */
  instructions?: string;

  /**
   * Updated maximum test duration in seconds.
   */
  max_duration_seconds?: number;

  /**
   * Updated name for the assistant test. Must be unique and descriptive.
   */
  name?: string;

  /**
   * Updated evaluation criteria for assessing assistant performance.
   */
  rubric?: Array<TestUpdateParams.Rubric>;

  /**
   * Updated communication channel for the test execution.
   */
  telnyx_conversation_channel?: TelnyxConversationChannel;

  /**
   * Updated test suite assignment for better organization.
   */
  test_suite?: string;
}

export namespace TestUpdateParams {
  export interface Rubric {
    /**
     * Specific guidance on how to assess the assistant’s performance for this rubric
     * item.
     */
    criteria: string;

    /**
     * Label for the evaluation criterion, e.g., Empathy, Accuracy, Clarity.
     */
    name: string;
  }
}

Tests.TestSuites = TestSuites;
Tests.Runs = Runs;

export declare namespace Tests {
  export {
    type AssistantTest as AssistantTest,
    type TelnyxConversationChannel as TelnyxConversationChannel,
    type AssistantTestsDefaultFlatPagination as AssistantTestsDefaultFlatPagination,
    type TestListParams as TestListParams,
    type TestCreateParams as TestCreateParams,
    type TestUpdateParams as TestUpdateParams,
  };

  export { TestSuites as TestSuites, type TestSuiteListResponse as TestSuiteListResponse };

  export {
    Runs as Runs,
    type TestRunDetailResult as TestRunDetailResult,
    type TestRunResponse as TestRunResponse,
    type TestStatus as TestStatus,
    type TestRunResponsesDefaultFlatPagination as TestRunResponsesDefaultFlatPagination,
    type RunListParams as RunListParams,
    type RunTriggerParams as RunTriggerParams,
    type RunRetrieveParams as RunRetrieveParams,
  };
}
