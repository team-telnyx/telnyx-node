// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as HostedSignupsAPI from './hosted-signups';
import {
  HostedSignupCreateParams,
  HostedSignupCreateResponse,
  HostedSignupListParams,
  HostedSignupRetrieveResponse,
  HostedSignups,
  WhatsappHostedSignup,
  WhatsappHostedSignupsDefaultFlatPagination,
} from './hosted-signups';
import * as SignupAPI from './signup';
import {
  Signup,
  SignupListParams,
  SignupListResponse,
  SignupListResponsesDefaultFlatPagination,
  SignupRetrieveStatusResponse,
} from './signup';
import * as TemplatesAPI from './templates';
import {
  TemplateCreateParams,
  TemplateCreateResponse,
  TemplateListParams,
  Templates,
  WhatsappTemplateBodyComponent,
  WhatsappTemplateButtonsComponent,
  WhatsappTemplateCarouselComponent,
  WhatsappTemplateFooterComponent,
  WhatsappTemplateHeaderComponent,
} from './templates';
import * as UserDataAPI from './user-data';
import {
  UserData,
  UserDataRetrieveResponse,
  UserDataUpdateParams,
  UserDataUpdateResponse,
  WhatsappUserData,
} from './user-data';
import * as BusinessAccountsAPI from './business-accounts/business-accounts';
import {
  BusinessAccountListParams,
  BusinessAccountListResponse,
  BusinessAccountListResponsesDefaultFlatPagination,
  BusinessAccountRetrieveResponse,
  BusinessAccounts,
} from './business-accounts/business-accounts';
import * as PhoneNumbersAPI from './phone-numbers/phone-numbers';
import {
  PhoneNumberGetParams,
  PhoneNumberGetResponse,
  PhoneNumberListParams,
  PhoneNumberListResponse,
  PhoneNumberListResponsesDefaultFlatPagination,
  PhoneNumberResendVerificationParams,
  PhoneNumberRetrieveConversationWindowParams,
  PhoneNumberRetrieveConversationWindowResponse,
  PhoneNumberRetrievePhoneNumberResponse,
  PhoneNumberVerifyParams,
  PhoneNumbers,
  WhatsappPhoneResponse,
} from './phone-numbers/phone-numbers';

export class Whatsapp extends APIResource {
  businessAccounts: BusinessAccountsAPI.BusinessAccounts = new BusinessAccountsAPI.BusinessAccounts(
    this._client,
  );
  templates: TemplatesAPI.Templates = new TemplatesAPI.Templates(this._client);
  phoneNumbers: PhoneNumbersAPI.PhoneNumbers = new PhoneNumbersAPI.PhoneNumbers(this._client);
  userData: UserDataAPI.UserData = new UserDataAPI.UserData(this._client);
  signup: SignupAPI.Signup = new SignupAPI.Signup(this._client);
  hostedSignups: HostedSignupsAPI.HostedSignups = new HostedSignupsAPI.HostedSignups(this._client);
}

Whatsapp.BusinessAccounts = BusinessAccounts;
Whatsapp.Templates = Templates;
Whatsapp.PhoneNumbers = PhoneNumbers;
Whatsapp.UserData = UserData;
Whatsapp.Signup = Signup;
Whatsapp.HostedSignups = HostedSignups;

export declare namespace Whatsapp {
  export {
    BusinessAccounts as BusinessAccounts,
    type BusinessAccountRetrieveResponse as BusinessAccountRetrieveResponse,
    type BusinessAccountListResponse as BusinessAccountListResponse,
    type BusinessAccountListResponsesDefaultFlatPagination as BusinessAccountListResponsesDefaultFlatPagination,
    type BusinessAccountListParams as BusinessAccountListParams,
  };

  export {
    Templates as Templates,
    type WhatsappTemplateBodyComponent as WhatsappTemplateBodyComponent,
    type WhatsappTemplateButtonsComponent as WhatsappTemplateButtonsComponent,
    type WhatsappTemplateCarouselComponent as WhatsappTemplateCarouselComponent,
    type WhatsappTemplateFooterComponent as WhatsappTemplateFooterComponent,
    type WhatsappTemplateHeaderComponent as WhatsappTemplateHeaderComponent,
    type TemplateCreateResponse as TemplateCreateResponse,
    type TemplateListParams as TemplateListParams,
    type TemplateCreateParams as TemplateCreateParams,
  };

  export {
    PhoneNumbers as PhoneNumbers,
    type WhatsappPhoneResponse as WhatsappPhoneResponse,
    type PhoneNumberListResponse as PhoneNumberListResponse,
    type PhoneNumberGetResponse as PhoneNumberGetResponse,
    type PhoneNumberRetrieveConversationWindowResponse as PhoneNumberRetrieveConversationWindowResponse,
    type PhoneNumberRetrievePhoneNumberResponse as PhoneNumberRetrievePhoneNumberResponse,
    type PhoneNumberListResponsesDefaultFlatPagination as PhoneNumberListResponsesDefaultFlatPagination,
    type PhoneNumberListParams as PhoneNumberListParams,
    type PhoneNumberResendVerificationParams as PhoneNumberResendVerificationParams,
    type PhoneNumberVerifyParams as PhoneNumberVerifyParams,
    type PhoneNumberRetrieveConversationWindowParams as PhoneNumberRetrieveConversationWindowParams,
    type PhoneNumberGetParams as PhoneNumberGetParams,
  };

  export {
    UserData as UserData,
    type WhatsappUserData as WhatsappUserData,
    type UserDataRetrieveResponse as UserDataRetrieveResponse,
    type UserDataUpdateResponse as UserDataUpdateResponse,
    type UserDataUpdateParams as UserDataUpdateParams,
  };

  export {
    Signup as Signup,
    type SignupListResponse as SignupListResponse,
    type SignupRetrieveStatusResponse as SignupRetrieveStatusResponse,
    type SignupListResponsesDefaultFlatPagination as SignupListResponsesDefaultFlatPagination,
    type SignupListParams as SignupListParams,
  };

  export {
    HostedSignups as HostedSignups,
    type WhatsappHostedSignup as WhatsappHostedSignup,
    type HostedSignupCreateResponse as HostedSignupCreateResponse,
    type HostedSignupRetrieveResponse as HostedSignupRetrieveResponse,
    type WhatsappHostedSignupsDefaultFlatPagination as WhatsappHostedSignupsDefaultFlatPagination,
    type HostedSignupListParams as HostedSignupListParams,
    type HostedSignupCreateParams as HostedSignupCreateParams,
  };
}
