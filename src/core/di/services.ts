import { MathJsService } from '../../infrastructure/math/MathJsService';
import { LinearSampler } from '../services/LinearSampler';

// Singleton instances
export const mathEngine = new MathJsService();
export const sampler2D = new LinearSampler(mathEngine);
