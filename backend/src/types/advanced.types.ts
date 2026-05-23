/**
 * Advanced Complex Memory System Types
 * Ultra-sophisticated type definitions for multi-technique integration,
 * community sharing, and memory assessment
 */

/**
 * SYNAPTIC RESONANCE METRIC (SRM) - Proprietary Memory Currency
 * Not just points - measures actual neural encoding strength
 * 
 * Calculation Formula:
 * SRM = (Encoding_Efficiency × Retention_Curve × Cross_Technique_Synergy × Temporal_Consolidation) ^ (Mastery_Level)
 * 
 * Ranges:
 * - 0-100: Novice Formation
 * - 100-500: Emerging Pathways
 * - 500-2000: Deep Crystallization
 * - 2000-10000: Master Consolidation
 * - 10000+: Mythic Permanence
 */
export interface ISynapticResonance {
  id: string;
  userId: string;
  totalSRM: number; // Total career SRM
  weeklySRM: number; // Weekly accumulation
  monthlySRM: number; // Monthly accumulation
  
  // SRM Component Breakdown
  encodingResonance: number; // How efficiently encoded (0-100)
  retentionResonance: number; // Retention curve strength (0-100)
  synergyResonance: number; // Cross-technique bonus (0-500)
  consolidationResonance: number; // Temporal consolidation (0-100)
  masteryMultiplier: number; // Level-based multiplier (1.0-5.0)
  
  // Tier System
  tier: SynapticTier;
  tierProgress: number; // 0-100: Progress to next tier
  
  // Special Metrics
  resonanceStreak: number; // Consecutive days earning SRM
  peakResonanceDay: number; // Highest SRM earned in one day
  averageDailySRM: number;
}

export enum SynapticTier {
  NEURAL_SPARK = 'neural_spark', // 0-100
  SYNAPSE_FORMING = 'synapse_forming', // 100-500
  PATHWAY_DEEPENING = 'pathway_deepening', // 500-2000
  CRYSTALLINE_CORE = 'crystalline_core', // 2000-10000
  MYTHIC_PERMANENCE = 'mythic_permanence', // 10000+
}

/**
 * Advanced Multi-Technique Combination System
 * Allows sophisticated blending of multiple memory methods
 */
export interface IMultiTechniqueEncoding {
  id: string;
  memoryObjectId: string;
  userId: string;
  
  // Primary technique + supporting techniques
  primaryTechnique: MemoryTechnique;
  secondaryTechniques: MemoryTechnique[];
  tertiaryTechniques?: MemoryTechnique[];
  
  // Encoding data for each technique
  techniqueLayers: ITechniqueLay [];
  
  // Synergy metrics
  synergisticBonus: number; // 1.0 - 2.5x multiplier
  totalEncodingTime: number; // milliseconds
  encodingComplexity: 'simple' | 'moderate' | 'advanced' | 'expert';
  
  // Cross-technique references
  palaceNodeLinks: string[]; // If using memory palace
  numericSystemReferences: number[]; // If using numeric
  narrativeChainSegments: string[]; // If using story method
  associationMaps: IAssociationNode[]; // Visual associations
  
  createdAt: Date;
  lastReviewedAt: Date | null;
}

export interface ITechniqueLay {
  technique: MemoryTechnique;
  encoding: any; // Technique-specific encoding
  strength: number; // 0-100: How well encoded
  retrievalCues: string[];
  failurePatterns: string[];
}

export interface IAssociationNode {
  id: string;
  sourceContent: string;
  targetContent: string;
  associationType: 'spatial' | 'visual' | 'semantic' | 'emotional' | 'kinesthetic';
  strength: number; // 0-100
  crossTechniqueReference?: string; // Reference to another technique
}

export enum MemoryTechnique {
  MEMORY_PALACE = 'memory_palace',
  MAJOR_SYSTEM = 'major_system',
  PAO_SYSTEM = 'pao_system',
  NAME_FACE = 'name_face',
  STORY_CHAIN = 'story_chain',
  CHUNKING = 'chunking',
  PEGGING = 'pegging',
  DOMINIC_SYSTEM = 'dominic_system',
  ALPHABET_PAGING = 'alphabet_paging',
  BODY_ROUTE = 'body_route',
  LINK_SYSTEM = 'link_system',
}

/**
 * Comprehensive Memory Assessment System
 * Pre-test and Post-test with detailed diagnostics
 */
export interface IMemoryAssessment {
  id: string;
  userId: string;
  type: 'pre_test' | 'post_test' | 'diagnostic' | 'mastery';
  
  // Assessment metadata
  createdAt: Date;
  completedAt: Date | null;
  duration: number; // milliseconds
  
  // Multi-domain testing
  domains: IAssessmentDomain[];
  
  // Overall scores
  totalScore: number; // 0-1000
  reliabilityScore: number; // Consistency metric (0-100)
  growthIndex: number; // Pre vs Post comparison (0-500)
  
  // Cognitive profile
  cognitiveProfile: ICognitiveProfile;
  
  // Recommendations
  recommendedTechniques: MemoryTechnique[];
  strengths: string[];
  improvementAreas: string[];
  personalizationFactors: Record<string, any>;
}

export interface IAssessmentDomain {
  domain: 'spatial' | 'numeric' | 'verbal' | 'visual' | 'temporal' | 'kinesthetic';
  baselineScore: number; // Pre-test score
  currentScore: number; // Post-test score
  improvementPercentage: number;
  timePerItem: number; // milliseconds
  accuracy: number; // 0-100
  consistency: number; // Variance in performance
}

export interface ICognitiveProfile {
  workingMemoryCapacity: number; // 1-10 scale
  processingSpeed: number; // items per second
  attentionSpan: number; // seconds
  visualMemory: number; // 0-100
  verbalMemory: number; // 0-100
  spatialMemory: number; // 0-100
  numericMemory: number; // 0-100
  processingStyle: 'visual' | 'auditory' | 'kinesthetic' | 'mixed';
  learningPace: 'slow' | 'moderate' | 'fast' | 'accelerated';
  optimal LearnIngTime: number; // minutes
  focusPeakHours: number[]; // Hours 0-23
}

/**
 * Community Memory Sharing Platform
 * Users share favorite themes and memorization content
 */
export interface ICommunityMemoryPost {
  id: string;
  authorId: string;
  authorUsername: string;
  authorAvatarUrl: string;
  
  // Content
  title: string;
  description: string;
  content: string; // What to memorize
  category: MemoryCategory;
  difficulty: 'beginner' | 'intermediate' | 'advanced' | 'master';
  
  // Technique metadata
  primaryTechnique: MemoryTechnique;
  suggestedTechniques: MemoryTechnique[];
  
  // Theme
  theme: string; // "History", "Science", "Languages", etc.
  customThemeTag: string; // User-created tag
  visualTheme?: string; // Image/color scheme for memory palace
  emotionalContext?: string; // Emotional anchor for recall
  
  // Content encoding
  encodingTip: string; // Specific technique recommendation
  memoryStory?: string; // Associated narrative
  keyMnemonics?: string[];
  
  // Community metrics
  views: number;
  saves: number;
  completions: number; // How many users memorized it
  averageScore: number; // Average user performance (0-100)
  
  // Comments and responses
  comments: ICommunityComment[];
  userResponses: ICommunityUserResponse[];
  
  // Moderation
  createdAt: Date;
  updatedAt: Date;
  isVerified: boolean; // Community verification
  qualityScore: number; // 0-100: Content quality
}

export enum MemoryCategory {
  HISTORY = 'history',
  SCIENCE = 'science',
  LANGUAGES = 'languages',
  PROFESSIONAL = 'professional',
  CREATIVE = 'creative',
  PERSONAL = 'personal',
  ACADEMIC = 'academic',
  ENTERTAINMENT = 'entertainment',
  WELLNESS = 'wellness',
  CUSTOM = 'custom',
}

export interface ICommunityComment {
  id: string;
  userId: string;
  username: string;
  content: string;
  technique: MemoryTechnique;
  successTip: string; // How they successfully memorized it
  upvotes: number;
  createdAt: Date;
}

export interface ICommunityUserResponse {
  id: string;
  userId: string;
  postId: string;
  responseContent: string; // What they memorized
  accuracy: number; // 0-100
  timeToMemorize: number; // seconds
  techniquesUsed: MemoryTechnique[];
  personalTip: string; // Their success strategy
  srmEarned: number;
  createdAt: Date;
}

/**
 * Advanced Training/Retraining System
 * Allows users to retrain and re-level at each stage
 */
export interface ITrainingProgram {
  id: string;
  userId: string;
  technique: MemoryTechnique;
  
  // Program structure
  stage: number; // 1-10: Progressive stages
  currentLevel: number; // Can retrain at same level
  maxLevelReached: number;
  retrainingCount: number;
  
  // Training sessions
  sessions: ITrainingSession[];
  totalSessionTime: number; // minutes
  
  // Performance tracking
  stageProgress: number; // 0-100: Progress through current stage
  consecutiveSuccesses: number;
  masteryThreshold: number; // Requirements to advance
  
  // Retraining logic
  lastRetrainingDate: Date | null;
  retrainingReasons: string[]; // Why they retrained
  performanceTrendAfterRetrain: number; // Improvement percentage
  
  // Recommended next action
  recommendedAction: 'advance' | 'retrain' | 'practice_more' | 'skip';
  actionReasoning: string;
  
  createdAt: Date;
  updatedAt: Date;
}

export interface ITrainingSession {
  id: string;
  programId: string;
  sessionNumber: number;
  startedAt: Date;
  completedAt: Date | null;
  duration: number; // seconds
  
  // Session content
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  itemsPresented: number;
  itemsCorrect: number;
  accuracy: number;
  
  // Detailed metrics
  performanceMetrics: ISessionMetrics;
  
  // Learning data
  techniqueVariations: ITechniqueVariation[];
  errors: ISessionError[];
  successPatterns: string[];
  
  // Feedback and tips
  generatedTips: IMemorizationTip[];
  personalizedInsights: string[];
  nextSessionRecommendation: string;
}

export interface ISessionMetrics {
  averageEncodingTime: number;
  averageRecallTime: number;
  speedTrend: 'improving' | 'stable' | 'declining';
  accuracyTrend: 'improving' | 'stable' | 'declining';
  cognitiveLoad: number; // 0-100: Perceived difficulty
  engagementLevel: number; // 0-100: User engagement
  confidenceLevel: number; // 0-100: User confidence
}

export interface ITechniqueVariation {
  technique: MemoryTechnique;
  variationName: string;
  effectiveness: number; // 0-100
  userPreference: number; // 0-100
  timeRequired: number;
}

export interface ISessionError {
  itemIndex: number;
  expectedAnswer: string;
  userAnswer: string;
  errorType: 'encoding' | 'retrieval' | 'interference' | 'decay';
  correctionMethod: string;
}

export interface IMemorizationTip {
  id: string;
  technique: MemoryTechnique;
  tipType: 'encoding' | 'retrieval' | 'maintenance' | 'troubleshooting';
  title: string;
  description: string;
  example: string;
  effectiveness: number; // 0-100: How effective this tip is
  scientificBasis: string; // Why this works neurologically
  visualization?: string; // ASCII or description of visualization
}

/**
 * Memory Mastery System
 * Final tier with ultimate challenges and achievements
 */
export interface IMemoryMastery {
  id: string;
  userId: string;
  
  // Mastery level
  masteryLevel: 1 | 2 | 3 | 4 | 5; // 5 = Ultimate Mastery
  masteryPercentage: number; // 0-100
  masteryCompletedAt: Date | null;
  
  // Mastery challenges
  challenges: IMasteryChallenge[];
  completedChallenges: number;
  
  // Ultimate achievements
  achievements: IUltimateAchievement[];
  
  // Mastery badge
  badgeLevel: 'bronze' | 'silver' | 'gold' | 'platinum' | 'diamond';
  badgeEarnedAt: Date | null;
  
  // Legacy status
  isLegacyMember: boolean;
  legacyBenefits: string[];
  
  // Hall of fame eligibility
  hallOfFameEligible: boolean;
  hallOfFameRank?: number;
  
  createdAt: Date;
}

export interface IMasteryChallenge {
  id: string;
  name: string;
  description: string;
  difficulty: 'legendary' | 'mythic' | 'godlike';
  
  // Challenge specifications
  itemCount: number;
  timeLimit: number; // seconds
  requiredAccuracy: number; // 0-100
  techniqueRestrictions?: MemoryTechnique[]; // Must use specific techniques
  techniqueRequired: MemoryTechnique[];
  
  // Challenge content
  content: any[];
  
  // Scoring
  basePoints: number;
  perfectBonus: number;
  speedBonus: number;
  
  // User attempt data
  attempts: IMasteryChallengeAttempt[];
  bestAttempt?: IMasteryChallengeAttempt;
  completed: boolean;
  completedAt?: Date;
  
  srmReward: number;
}

export interface IMasteryChallengeAttempt {
  id: string;
  attemptNumber: number;
  startedAt: Date;
  completedAt: Date;
  duration: number;
  
  itemsCorrect: number;
  accuracy: number;
  score: number;
  srmEarned: number;
  
  feedback: string;
  performanceAnalysis: string;
}

export interface IUltimateAchievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  rarity: 'ultra_rare' | 'legendary' | 'mythic' | 'godlike' | 'supreme';
  srmReward: number;
  unlockedAt: Date;
}

/**
 * Sophisticated Grading System
 * Evaluates memory performance across multiple dimensions
 */
export interface IMemoryGrade {
  id: string;
  userId: string;
  assessmentId?: string;
  
  // Multi-dimensional grading
  grades: IMultiDimensionalGrade;
  
  // Overall memory score
  overallMemoryIndex: number; // 0-10000: Ultimate score
  percentile: number; // Where user ranks globally (0-100)
  
  // Grade explanation
  gradeBreakdown: string;
  strengthAreas: string[];
  developmentAreas: string[];
  
  createdAt: Date;
}

export interface IMultiDimensionalGrade {
  // Core dimensions
  encodingQuality: number; // 0-100
  retrievalSpeed: number; // 0-100
  longTermRetention: number; // 0-100
  accuracyConsistency: number; // 0-100
  cognitiveFlexibility: number; // 0-100
  
  // Advanced dimensions
  techniqueMastery: number; // 0-100
  synergisticIntegration: number; // 0-100
  emotionalAnchoring: number; // 0-100
  spatialVisualization: number; // 0-100
  mentalVelocity: number; // 0-100
  
  // Special dimensions
  innovationScore: number; // Creating new techniques (0-100)
  communityContribution: number; // Sharing knowledge (0-100)
  neuroplasticityIndex: number; // Brain adaptation (0-100)
}

/**
 * Advanced Hybrid Encoding Strategy
 * Combines multiple techniques with cross-technique optimization
 */
export interface IHybridStrategy {
  id: string;
  userId: string;
  
  // Strategy definition
  name: string;
  description: string;
  techniques: MemoryTechnique[];
  combinationLogic: string; // How techniques work together
  
  // Performance data
  effectiveness: number; // 0-100
  retentionCurve: number[]; // Performance over time
  reliabilityScore: number; // 0-100
  
  // Usage statistics
  timesUsed: number;
  averageAccuracy: number;
  averageEncodingTime: number;
  
  // Community features
  isPublic: boolean;
  creator: string; // Username of creator
  adoptedByCount: number; // How many users use this
  avgRating: number; // 0-5
  
  // Variations
  variants: IStrategyVariant[];
  
  createdAt: Date;
}

export interface IStrategyVariant {
  id: string;
  variantName: string;
  modifications: string[];
  effectiveness: number;
  useCases: string[];
}

/**
 * Memory Theme System
 * Users create and share personalized memorization themes
 */
export interface IMemoryTheme {
  id: string;
  userId: string;
  
  // Theme metadata
  name: string;
  description: string;
  category: MemoryCategory;
  
  // Visual representation
  colorScheme: IColorScheme;
  backgroundImage?: string;
  iconSet: string;
  emotionalTone: 'academic' | 'creative' | 'adventurous' | 'meditative';
  
  // Content organization
  structure: IThemeStructure;
  
  // Community
  isPublic: boolean;
  usedByCount: number;
  averageRating: number;
  
  // Memory items using this theme
  memoryItems: string[]; // Memory object IDs
  
  createdAt: Date;
  updatedAt: Date;
}

export interface IColorScheme {
  primary: string; // Hex color
  secondary: string;
  accent: string;
  background: string;
  text: string;
}

export interface IThemeStructure {
  spatialLayout: 'linear' | 'circular' | 'hierarchical' | 'network';
  visualAids: 'enabled' | 'minimal' | 'rich';
  narrativeStyle: 'abstract' | 'concrete' | 'fantastical' | 'personal';
  difficultyProgression: 'linear' | 'adaptive' | 'random';
}
