// Named import — like PHP: use MathUtils\{add, subtract};
import { add, subtract, PI } from './mathUtils';

// Default import — like PHP: use App\Logger;
import Logger from './logger';

// Rename on import — like PHP: use App\Logger as AppLogger;
import { add as sum } from './mathUtils';

const logger = new Logger('Modules');

logger.log(`add(3, 4)      = ${add(3, 4)}`);
logger.log(`subtract(10, 3) = ${subtract(10, 3)}`);
logger.log(`PI             = ${PI}`);
logger.log(`sum alias(2, 2) = ${sum(2, 2)}`);
