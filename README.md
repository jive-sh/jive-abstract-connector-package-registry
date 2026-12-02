# jive-abstract-connector-package-registry

The Jive abstract for package registries: organizations and packages. It declares the provider's resource types, each with its CRUD functions, and
builds a connector's contract from them. A connector, a `jive-connector-*` package that depends on this one, extends
it: a Convex component exposing `PackageRegistryComponentApi`, plus its connect code
([jive-abstract-connector](https://github.com/jive-sh/jive-abstract-connector)).

The definition is in `src/internal/public/package-registry.ts`. A connector's scaffold writes its functions and validators from
it, and its build fails when the component differs from the contract.
