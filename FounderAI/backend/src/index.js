"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
Object.defineProperty(exports, "__esModule", { value: true });
var express_1 = require("express");
var cors_1 = require("cors");
var dotenv_1 = require("dotenv");
var supabase_js_1 = require("@supabase/supabase-js");
var openai_1 = require("openai");
dotenv_1.default.config();
var app = (0, express_1.default)();
var port = process.env.PORT || 3000;
// Middleware
app.use((0, cors_1.default)({
    origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
    credentials: true,
}));
app.use(express_1.default.json());
// Initialize Supabase - only if valid URL provided
var supabase = null;
if (process.env.SUPABASE_URL && process.env.SUPABASE_URL.startsWith('http')) {
    supabase = (0, supabase_js_1.createClient)(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY || '');
}
else {
    console.warn('⚠️  Supabase not configured - set valid SUPABASE_URL in .env');
}
// Initialize OpenAI - only if API key provided
var openai = null;
if (process.env.OPENAI_API_KEY) {
    openai = new openai_1.default({
        apiKey: process.env.OPENAI_API_KEY,
    });
}
else {
    console.warn('⚠️  OpenAI not configured - set OPENAI_API_KEY in .env');
}
// Helper function to generate startup blueprint using OpenAI
function generateStartupBlueprint(idea) {
    return __awaiter(this, void 0, void 0, function () {
        var response, content, jsonMatch;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, openai.chat.completions.create({
                        model: 'gpt-4-turbo-preview',
                        messages: [
                            {
                                role: 'system',
                                content: "You are an expert startup consultant and co-founder advisor. Generate comprehensive startup blueprints based on ideas. Return valid JSON only.",
                            },
                            {
                                role: 'user',
                                content: "Generate a complete startup blueprint for this idea: ".concat(idea, ". Include: startup name, tagline, elevator pitch, market analysis (TAM/SAM/SOM), 3 competitors with strengths/weaknesses, revenue model, and launch strategy. Return as valid JSON."),
                            },
                        ],
                        temperature: 0.7,
                    })];
                case 1:
                    response = _a.sent();
                    content = response.choices[0].message.content || '';
                    try {
                        jsonMatch = content.match(/\{[\s\S]*\}/);
                        if (jsonMatch) {
                            return [2 /*return*/, JSON.parse(jsonMatch[0])];
                        }
                    }
                    catch (e) {
                        console.error('Failed to parse OpenAI response:', e);
                    }
                    // Fallback blueprint
                    return [2 /*return*/, {
                            id: Date.now().toString(),
                            name: 'Your Startup',
                            tagline: 'Transforming the industry',
                            pitch: idea,
                            market: { tam: '$1B', sam: '$100M', som: '$10M' },
                            competitors: [
                                { name: 'Competitor 1', strengths: ['Market share'], weaknesses: ['Pricing'] },
                            ],
                            revenueModel: { pricing: '$99/month', annualRecurring: '$1M' },
                            launchStrategy: {
                                prelaunch: ['Build landing page', 'Create waitlist'],
                                launch: ['Product Hunt', 'LinkedIn'],
                                postlaunch: ['Email campaigns', 'Growth loops'],
                            },
                        }];
            }
        });
    });
}
// Routes
app.get('/api/health', function (req, res) {
    res.json({ status: 'OK' });
});
app.post('/api/chat', function (req, res) { return __awaiter(void 0, void 0, void 0, function () {
    var message, blueprint, reply_1, error_1;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                message = req.body.message;
                if (!message) {
                    return [2 /*return*/, res.status(400).json({ error: 'Message is required' })];
                }
                return [4 /*yield*/, generateStartupBlueprint(message)
                    // Format response
                ];
            case 1:
                blueprint = _a.sent();
                reply_1 = "Great idea! Here's your startup blueprint:\n\n";
                reply_1 += "**".concat(blueprint.name, "**\n");
                reply_1 += "".concat(blueprint.tagline, "\n\n");
                reply_1 += "**Elevator Pitch:** ".concat(blueprint.pitch, "\n\n");
                reply_1 += "**Market Opportunity:**\n";
                reply_1 += "- TAM: ".concat(blueprint.market.tam, "\n");
                reply_1 += "- SAM: ".concat(blueprint.market.sam, "\n");
                reply_1 += "- SOM: ".concat(blueprint.market.som, "\n\n");
                reply_1 += "**Key Competitors:**\n";
                blueprint.competitors.forEach(function (comp) {
                    reply_1 += "- ".concat(comp.name, ": ").concat(comp.strengths.join(', '), "\n");
                });
                reply_1 += "\n**Revenue Model:** ".concat(blueprint.revenueModel.pricing, "\n");
                reply_1 += "**Annual Recurring Revenue:** ".concat(blueprint.revenueModel.annualRecurring, "\n");
                res.json({ reply: reply_1, blueprint: blueprint });
                return [3 /*break*/, 3];
            case 2:
                error_1 = _a.sent();
                console.error('Error in /api/chat:', error_1);
                res.status(500).json({ error: 'Internal server error' });
                return [3 /*break*/, 3];
            case 3: return [2 /*return*/];
        }
    });
}); });
app.post('/api/startup/generate', function (req, res) { return __awaiter(void 0, void 0, void 0, function () {
    var idea, blueprint, error_2;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                idea = req.body.idea;
                if (!idea) {
                    return [2 /*return*/, res.status(400).json({ error: 'Idea is required' })];
                }
                return [4 /*yield*/, generateStartupBlueprint(idea)];
            case 1:
                blueprint = _a.sent();
                res.json({ blueprint: blueprint });
                return [3 /*break*/, 3];
            case 2:
                error_2 = _a.sent();
                console.error('Error generating startup:', error_2);
                res.status(500).json({ error: 'Failed to generate startup blueprint' });
                return [3 /*break*/, 3];
            case 3: return [2 /*return*/];
        }
    });
}); });
app.listen(port, function () {
    console.log("FounderAI Backend running on port ".concat(port));
});
