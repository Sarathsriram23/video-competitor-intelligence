import { Router } from 'express';
import { generateReport, downloadReportPPTX } from '../controllers/reportController.js';

const router = Router();

// Endpoint to generate competitive audit report
router.post('/generate', generateReport);

// Endpoint to download powerpoint presentation
router.post('/download', downloadReportPPTX);

export default router;
