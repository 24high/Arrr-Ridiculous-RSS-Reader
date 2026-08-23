// Copyright 2026 Dennis Michael Heine. All rights reserved.
// Proprietary software. See LICENSE.md for the End User License Agreement.

import { exec } from 'child_process';

export function checkCudaAvailable(): Promise<boolean> {
  return new Promise((resolve) => {
    exec('nvidia-smi', (error) => {
      resolve(!error);
    });
  });
}
