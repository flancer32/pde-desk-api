/** @type {Pde_Desk_Api_ResourceAdapter} */
export const adapter = {
    operations: [{
        code: 'read_value',
        definition: {format: 'urn:pde:definition:json-schema:1', document: {
            description: 'Read a fixed value.', inputSchema: {type: 'object'}
        }},
        async execute(args, context) {
            return {outcome: 'execution-success', data: 42,
                evidence: {origin: 'desk', effects: 'none', reason: 'Value read.'}};
        }
    }]
};

/** @type {Pde_Desk_Api_ExecutionContext} */
// @ts-expect-error Execution requires authenticated Consumer identity.
const missingConsumerIdentity = {invocationId: 'invocation-1'};
/** @type {Pde_Desk_Api_ExecutionContext} */
const context = {invocationId: 'invocation-1', consumer: {
    gateId: 'gate-1', accountId: 'account-1', consumerId: '00000000-0000-4000-8000-000000000001'
}};
// @ts-expect-error Consumer identity is read-only.
context.consumer.consumerId = 'spoofed';

/** @type {Pde_Desk_Api_ExecutionResult} */
// @ts-expect-error Nonexecution cannot assert possible effects.
const contradictoryNonexecution = {outcome: 'not-executed', evidence: {origin: 'desk', effects: 'possible', reason: 'Disconnected.'}};
/** @type {Pde_Desk_Api_ExecutionResult} */
// @ts-expect-error Uncertain outcomes cannot assert absence of effects.
const contradictoryUnknown = {outcome: 'unknown-outcome', evidence: {origin: 'desk', effects: 'none', reason: 'Disconnected.'}};
