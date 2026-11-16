/** @type {Pde_Desk_Api_ResourceAdapter} */
export const multiple = {
    operations: [{
        code: 'read_value',
        definition: {format: 'urn:pde:definition:json-schema:1', document: {
            description: 'Read a fixed value.', inputSchema: {type: 'object'}, outputSchema: {type: 'number'}, timeoutMs: 1000
        }},
        async execute(args, context) {
            return {outcome: 'execution-success', data: 42,
                evidence: {origin: 'desk', effects: 'none', reason: 'Value read.'}};
        }
    }, {
        code: 'native_value',
        definition: {format: 'urn:example:definition:1', document: {description: 'Native export.'}},
        execute() {
            return {outcome: 'unknown-outcome',
                evidence: {origin: 'resource', effects: 'possible', reason: 'Resource disconnected.'}};
        }
    }]
};

/** @type {Pde_Desk_Api_ResourceAdapter[]} */
export const adapters = [multiple];
/** @type {Pde_Desk_Api_ExecutionResult} */
export const error = {outcome: 'execution-error', data: {message: 'Resource refused completion.'},
    evidence: {origin: 'resource', effects: 'confirmed', reason: 'An earlier effect committed.'}};

/** @type {Pde_Desk_Api_ResourceOperation} */
// @ts-expect-error Every Operation requires its own executor.
const missingExecutor = {code: 'missing', definition: multiple.operations[0].definition};
/** @type {Pde_Desk_Api_ResourceOperation} */
// @ts-expect-error A complete Definition is mandatory.
const missingDefinition = {code: 'missing', execute: multiple.operations[0].execute};
/** @type {Pde_Desk_Api_ExecutionResult} */
// @ts-expect-error No additional outcome states.
const invalidOutcome = {outcome: 'partial-success', data: null, evidence: {origin: 'desk', effects: 'none', reason: 'Read.'}};
/** @type {Pde_Desk_Api_ExecutionResult} */
// @ts-expect-error Success requires Resource data.
const missingData = {outcome: 'execution-success', evidence: {origin: 'desk', effects: 'none', reason: 'Read.'}};
/** @type {Pde_Desk_Api_ExecutionResult} */
// @ts-expect-error Confirmed nonexecution cannot assert possible effects.
const contradictoryNonexecution = {outcome: 'not-executed', evidence: {origin: 'desk', effects: 'possible', reason: 'Disconnected.'}};
/** @type {Pde_Desk_Api_ExecutionResult} */
// @ts-expect-error Uncertainty cannot assert absence of effects.
const contradictoryUnknown = {outcome: 'unknown-outcome', evidence: {origin: 'desk', effects: 'none', reason: 'No response.'}};
/** @type {Pde_Desk_Api_ExecutionContext} */
// @ts-expect-error Execution context requires verified Consumer Access identity.
const missingConsumerIdentity = {invocationId: '00000000-0000-4000-8000-000000000000'};
/** @type {Pde_Desk_Api_ExecutionContext} */
const validExecutionContext = {invocationId: '00000000-0000-4000-8000-000000000000', consumer: {
    gateId: 'gate-1', accountId: 'account-1', consumerAccessId: 'access-1'
}};
// @ts-expect-error Consumer identity fields are read-only.
validExecutionContext.consumer.consumerAccessId = 'spoofed';

/** @type {Pde_Desk_Api_ResourceAdapter} */
export const stringInput = {
    operations: [{
        code: 'string_value',
        definition: {format: 'urn:example:definition:1', document: {input: 'string'}},
        execute(args) {
            if (typeof args !== 'string') {
                return {outcome: 'not-executed',
                    evidence: {origin: 'desk', effects: 'none', reason: 'Expected a string.'}};
            }
            return {outcome: 'execution-success', data: args.toUpperCase(),
                evidence: {origin: 'desk', effects: 'none', reason: 'String returned.'}};
        }
    }]
};

/** @type {Pde_Desk_Api_ResourceAdapter} */
export const arrayInput = {
    operations: [{
        code: 'array_value',
        definition: {format: 'urn:example:definition:1', document: {input: 'array'}},
        execute(args) {
            if (!Array.isArray(args)) {
                return {outcome: 'not-executed',
                    evidence: {origin: 'desk', effects: 'none', reason: 'Expected an array.'}};
            }
            return {outcome: 'execution-success', data: args.length,
                evidence: {origin: 'desk', effects: 'none', reason: 'Array length returned.'}};
        }
    }]
};
