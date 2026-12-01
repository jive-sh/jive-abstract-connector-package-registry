import { providerAbstract } from "jive-abstract-connector/tools/provider-abstract.ts";
import { runResourceCli } from "jive-abstract-connector/tools/resource-cli/public/cli.ts";
import { version } from "../../package.json";
import { packageRegistry } from "../internal/public/package-registry";

runResourceCli({ abstract: providerAbstract({ provider: packageRegistry, exportName: "packageRegistry", componentApiType: "PackageRegistryComponentApi" }), version });
