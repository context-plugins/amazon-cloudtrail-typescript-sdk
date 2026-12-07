import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import type { ClientOptions } from "./client-options.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import { ChannelApi } from "./resources/channel-api.js";
import { Dashboard } from "./resources/dashboard.js";
import { EventDataStores } from "./resources/event-data-stores.js";
import { Events } from "./resources/events.js";
import { Import } from "./resources/import.js";
import { Operations } from "./resources/operations.js";
import { QueryApi } from "./resources/query-api.js";
import { ResourcePolicy } from "./resources/resource-policy.js";
import { TagApi } from "./resources/tag-api.js";
import { Trails } from "./resources/trails.js";
import { buildServers, type Servers } from "./servers.js";

/**
 * Generated from AWS's published Smithy model for AWS CloudTrail. 5 operation(s).
 */
export class AmazonCloudtrailClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;
  #channelApi?: ChannelApi;
  #dashboard?: Dashboard;
  #eventDataStores?: EventDataStores;
  #events?: Events;
  #import?: Import;
  #operations?: Operations;
  #queryApi?: QueryApi;
  #resourcePolicy?: ResourcePolicy;
  #tagApi?: TagApi;
  #trails?: Trails;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "AMAZON_CLOUDTRAIL_LOG"),
      defaultHeaders: [
        { name: "User-Agent", value: "AmazonCloudtrailClient/0.1.0 TypeScript", schema: s.string() },
        { name: "X-APIMatic-Lang", value: "TypeScript", schema: s.string() },
        { name: "X-APIMatic-Package-Version", value: "0.1.0", schema: s.string() },
        { name: "X-APIMatic-Gen-Version", value: "4.0.0", schema: s.string() },
        { name: "X-APIMatic-OS", value: host.operatingSystem(), schema: s.optional(s.string()) },
        { name: "X-APIMatic-Runtime", value: host.runtimeDescription(), schema: s.optional(s.string()) },
      ],
      defaultQuery: [],
      defaultPathParams: [],
    });

    this.#servers = buildServers(options);

    this.#auth = buildAuthSchemes(options);
  }

  get channelApi(): ChannelApi {
    return (this.#channelApi ??= new ChannelApi(this.#rawClient, this.#servers, this.#auth));
  }

  get dashboard(): Dashboard {
    return (this.#dashboard ??= new Dashboard(this.#rawClient, this.#servers, this.#auth));
  }

  get eventDataStores(): EventDataStores {
    return (this.#eventDataStores ??= new EventDataStores(this.#rawClient, this.#servers, this.#auth));
  }

  get events(): Events {
    return (this.#events ??= new Events(this.#rawClient, this.#servers, this.#auth));
  }

  get import(): Import {
    return (this.#import ??= new Import(this.#rawClient, this.#servers, this.#auth));
  }

  get operations(): Operations {
    return (this.#operations ??= new Operations(this.#rawClient, this.#servers, this.#auth));
  }

  get queryApi(): QueryApi {
    return (this.#queryApi ??= new QueryApi(this.#rawClient, this.#servers, this.#auth));
  }

  get resourcePolicy(): ResourcePolicy {
    return (this.#resourcePolicy ??= new ResourcePolicy(this.#rawClient, this.#servers, this.#auth));
  }

  get tagApi(): TagApi {
    return (this.#tagApi ??= new TagApi(this.#rawClient, this.#servers, this.#auth));
  }

  get trails(): Trails {
    return (this.#trails ??= new Trails(this.#rawClient, this.#servers, this.#auth));
  }
}
