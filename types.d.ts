/** Public structural contracts. No TeqFW runtime namespace is registered. */
declare global {
    /** Authenticated invocation context; descriptive authority context, not an independent grant. */
    type Pde_Desk_Api_ExecutionContext = {
        /** Gate-assigned Invocation UUID; neither authorization nor an idempotency key. */
        readonly invocationId: string;
        /** Verified Consumer authority context from the authenticated Wire request. */
        readonly consumer: {
            /** Authenticated Wire context.gate. */
            readonly gateId: string;
            /** Authenticated Wire context.account. */
            readonly accountId: string;
            /** Authenticated Wire context.consumer UUID; not an external-person identity. */
            readonly consumerId: string;
        };
    };

    /** One explicit final outcome using existing Wire origin/reason/effects fields.
     * Reasons are meaningful and secret-filtered. Resource origin is a Desk-attributed
     * report, not an independent Resource signature. Exceptions/rejections never
     * automatically prove nonexecution. Execution errors may have effects; none
     * requires positive evidence. Not-executed positively confirms nonexecution;
     * unknown-outcome cannot assert no effects. No execution history is required. */
    type Pde_Desk_Api_ExecutionResult =
        {outcome: 'execution-success'; data: Pde_Desk_Api_JsonValue;
            evidence: {origin: 'desk'; reason: string; effects: 'none' | 'possible' | 'confirmed' | 'unknown'}}
        | {outcome: 'execution-error'; data?: Pde_Desk_Api_JsonValue;
            evidence: {origin: 'desk' | 'resource' | 'unknown'; reason: string; effects: 'none' | 'possible' | 'confirmed' | 'unknown'}}
        | {outcome: 'not-executed'; data?: Pde_Desk_Api_JsonValue;
            evidence: {origin: 'desk'; reason: string; effects: 'none'}}
        | {outcome: 'unknown-outcome'; data?: Pde_Desk_Api_JsonValue;
            evidence: {origin: 'desk' | 'resource' | 'unknown'; reason: string; effects: 'possible' | 'confirmed' | 'unknown'}};

    /** JSON-compatible arguments and Resource data. I-JSON limits still require runtime validation. */
    type Pde_Desk_Api_JsonValue = null | boolean | number | string | Pde_Desk_Api_JsonValue[] | {[key: string]: Pde_Desk_Api_JsonValue};

    /** Complete current PDE export, independent of the adapter's internal model. */
    type Pde_Desk_Api_OperationDefinition = {
        /** Absolute format URI; baseline: urn:pde:definition:json-schema:1. Never fetched. */
        format: string;
        /** Complete format-specific I-JSON document, including constraints and extensions. */
        document: {[key: string]: Pde_Desk_Api_JsonValue};
    };

    /** Statically supplied by the Composition Root; no independent PDE identity. */
    type Pde_Desk_Api_ResourceAdapter = {
        operations: readonly Pde_Desk_Api_ResourceOperation[];
    };

    /** Resource-owned Definition, validation and interaction for one stable Operation. */
    type Pde_Desk_Api_ResourceOperation = {
        /** ^[a-z][a-z0-9_]*$, max 32 characters, unique across the entire Desk API.
         * Types cannot enforce syntax, semantic stability or runtime uniqueness. */
        code: string;
        definition: Pde_Desk_Api_OperationDefinition;
        /** Validate arguments before Resource interaction. No automatic retries.
         * Promise support alone does not coordinate current Desk Policy or Person confirmation. */
        execute: (args: Pde_Desk_Api_JsonValue, context: Pde_Desk_Api_ExecutionContext) => Pde_Desk_Api_ExecutionResult | Promise<Pde_Desk_Api_ExecutionResult>;
    };
}

export type ExecutionContext = Pde_Desk_Api_ExecutionContext;
export type ExecutionResult = Pde_Desk_Api_ExecutionResult;
export type JsonValue = Pde_Desk_Api_JsonValue;
export type OperationDefinition = Pde_Desk_Api_OperationDefinition;
export type ResourceAdapter = Pde_Desk_Api_ResourceAdapter;
export type ResourceOperation = Pde_Desk_Api_ResourceOperation;
export {};
