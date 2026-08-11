import pkg from '../../../package.json' assert { type: 'json' };
import { z } from 'zod';

export const appVersion = z
	.string()
	.regex(/^\d+\.\d+\.\d+$/, 'package.json version must be semver major.minor.patch')
	.parse(pkg.version);
