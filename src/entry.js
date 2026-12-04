/**
 * Copyright IBM Corp. 2019, 2026
 * Copyright 2026 StepSecurity
 * SPDX-License-Identifier: MIT
 */

const core = require('@actions/core');
const { exportSecrets } = require('./action');
const { validateSubscription } = require('./subscription');

(async () => {
    try {
        await validateSubscription();
        await core.group('Get Vault Secrets', exportSecrets);
    } catch (error) {
        core.setOutput("errorMessage", error.message);
        core.setFailed(error.message);
    }
})();
