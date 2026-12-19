import raw from './polis.workflow.yaml?raw';
import { parseWorkflow } from './schema';

/** Boot: YAML validado uma vez por carregamento do módulo. */
export const bootResult = parseWorkflow(raw);
