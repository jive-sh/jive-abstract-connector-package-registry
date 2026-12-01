import { providerAbstract } from "jive-abstract-connector/tools/provider-abstract.ts";
import { runResourceCli } from "jive-abstract-resource";
import { version } from "../../package.json";
import { packageRegistry } from "../internal/public/package-registry";

runResourceCli({ abstract: providerAbstract({ provider: packageRegistry, exportName: "packageRegistry", componentApiType: "PackageRegistryComponentApi" }), version });
