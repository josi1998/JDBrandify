export interface QuestionnaireField {
  id: string
  type: "text" | "textarea" | "email" | "tel" | "select" | "multiselect" | "radio" | "checkbox" | "file"
  labelKey: string
  placeholderKey?: string
  required: boolean
  options?: { value: string; labelKey: string }[]
  validation?: {
    minLength?: number
    maxLength?: number
    pattern?: string
  }
}

export interface QuestionnaireSection {
  id: string
  titleKey: string
  descriptionKey?: string
  fields: QuestionnaireField[]
}

export interface QuestionnaireConfig {
  id: string
  titleKey: string
  descriptionKey: string
  sections: QuestionnaireSection[]
}

export const questionnaireConfigs: Record<string, QuestionnaireConfig> = {
  "brand-identity": {
    id: "brand-identity",
    titleKey: "questionnaire.brandIdentity.title",
    descriptionKey: "questionnaire.brandIdentity.description",
    sections: [
      {
        id: "client-info",
        titleKey: "questionnaire.sections.clientInfo",
        fields: [
          {
            id: "companyName",
            type: "text",
            labelKey: "form.companyName",
            placeholderKey: "form.companyName.placeholder",
            required: true,
          },
          {
            id: "contactPerson",
            type: "text",
            labelKey: "form.contactPerson",
            placeholderKey: "form.contactPerson.placeholder",
            required: true,
          },
          {
            id: "email",
            type: "email",
            labelKey: "form.email",
            placeholderKey: "form.email.placeholder",
            required: true,
          },
          {
            id: "phone",
            type: "tel",
            labelKey: "form.phone",
            placeholderKey: "form.phone.placeholder",
            required: false,
          },
        ],
      },
      {
        id: "business-overview",
        titleKey: "questionnaire.sections.businessOverview",
        fields: [
          {
            id: "businessDescription",
            type: "textarea",
            labelKey: "form.businessDescription",
            placeholderKey: "form.businessDescription.placeholder",
            required: true,
            validation: { minLength: 50, maxLength: 500 },
          },
          {
            id: "products",
            type: "textarea",
            labelKey: "form.products",
            placeholderKey: "form.products.placeholder",
            required: true,
          },
          {
            id: "targetAudience",
            type: "textarea",
            labelKey: "form.targetAudience",
            placeholderKey: "form.targetAudience.placeholder",
            required: true,
          },
        ],
      },
      {
        id: "brand-status",
        titleKey: "questionnaire.sections.brandStatus",
        fields: [
          {
            id: "existingLogo",
            type: "radio",
            labelKey: "form.existingLogo",
            required: true,
            options: [
              { value: "yes", labelKey: "common.yes" },
              { value: "no", labelKey: "common.no" },
            ],
          },
          {
            id: "currentIdentity",
            type: "textarea",
            labelKey: "form.currentIdentity",
            placeholderKey: "form.currentIdentity.placeholder",
            required: false,
          },
          {
            id: "brandLikes",
            type: "textarea",
            labelKey: "form.brandLikes",
            placeholderKey: "form.brandLikes.placeholder",
            required: false,
          },
        ],
      },
      {
        id: "goals-preferences",
        titleKey: "questionnaire.sections.goalsPreferences",
        fields: [
          {
            id: "brandGoals",
            type: "textarea",
            labelKey: "form.brandGoals",
            placeholderKey: "form.brandGoals.placeholder",
            required: true,
          },
          {
            id: "brandValues",
            type: "textarea",
            labelKey: "form.brandValues",
            placeholderKey: "form.brandValues.placeholder",
            required: true,
          },
          {
            id: "colorPreferences",
            type: "text",
            labelKey: "form.colorPreferences",
            placeholderKey: "form.colorPreferences.placeholder",
            required: false,
          },
          {
            id: "stylePreferences",
            type: "multiselect",
            labelKey: "form.stylePreferences",
            required: true,
            options: [
              { value: "minimalist", labelKey: "style.minimalist" },
              { value: "playful", labelKey: "style.playful" },
              { value: "bold", labelKey: "style.bold" },
              { value: "elegant", labelKey: "style.elegant" },
              { value: "modern", labelKey: "style.modern" },
              { value: "classic", labelKey: "style.classic" },
            ],
          },
        ],
      },
      {
        id: "deliverables-timeline",
        titleKey: "questionnaire.sections.deliverablesTimeline",
        fields: [
          {
            id: "deliverables",
            type: "checkbox",
            labelKey: "form.deliverables",
            required: true,
            options: [
              { value: "logo", labelKey: "deliverable.logo" },
              { value: "colorPalette", labelKey: "deliverable.colorPalette" },
              { value: "businessCards", labelKey: "deliverable.businessCards" },
              { value: "socialMedia", labelKey: "deliverable.socialMedia" },
              { value: "other", labelKey: "deliverable.other" },
            ],
          },
          {
            id: "timeline",
            type: "select",
            labelKey: "form.timeline",
            required: true,
            options: [
              { value: "1-2weeks", labelKey: "timeline.1-2weeks" },
              { value: "3-4weeks", labelKey: "timeline.3-4weeks" },
              { value: "1-2months", labelKey: "timeline.1-2months" },
              { value: "flexible", labelKey: "timeline.flexible" },
            ],
          },
          {
            id: "budget",
            type: "select",
            labelKey: "form.budget",
            required: true,
            options: [
              { value: "500-1000", labelKey: "budget.500-1000" },
              { value: "1000-2500", labelKey: "budget.1000-2500" },
              { value: "2500-5000", labelKey: "budget.2500-5000" },
              { value: "5000+", labelKey: "budget.5000+" },
            ],
          },
        ],
      },
    ],
  },
  "social-media": {
    id: "social-media",
    titleKey: "questionnaire.socialMedia.title",
    descriptionKey: "questionnaire.socialMedia.description",
    sections: [
      {
        id: "client-info",
        titleKey: "questionnaire.sections.clientInfo",
        fields: [
          { id: "companyName", type: "text", labelKey: "form.companyName", placeholderKey: "form.companyName.placeholder", required: true },
          { id: "contactPerson", type: "text", labelKey: "form.contactPerson", placeholderKey: "form.contactPerson.placeholder", required: true },
          { id: "email", type: "email", labelKey: "form.email", placeholderKey: "form.email.placeholder", required: true },
          { id: "phone", type: "tel", labelKey: "form.phone", placeholderKey: "form.phone.placeholder", required: false },
        ],
      },
      {
        id: "social-media-presence",
        titleKey: "questionnaire.socialMedia.presence",
        fields: [
          { id: "currentPlatforms", type: "checkbox", labelKey: "form.currentPlatforms", required: false, options: [
            { value: "facebook", labelKey: "platform.facebook" },
            { value: "instagram", labelKey: "platform.instagram" },
            { value: "linkedin", labelKey: "platform.linkedin" },
            { value: "tiktok", labelKey: "platform.tiktok" },
            { value: "twitter", labelKey: "platform.twitter" },
            { value: "youtube", labelKey: "platform.youtube" },
          ] },
          { id: "profileLinks", type: "textarea", labelKey: "form.profileLinks", placeholderKey: "form.profileLinks.placeholder", required: false },
          { id: "currentFollowerEngagement", type: "textarea", labelKey: "form.currentFollowerEngagement", placeholderKey: "form.currentFollowerEngagement.placeholder", required: false },
        ],
      },
      {
        id: "goals-objectives",
        titleKey: "questionnaire.socialMedia.goals",
        fields: [
          { id: "goals", type: "multiselect", labelKey: "form.goals", required: true, options: [
            { value: "engagement", labelKey: "goal.engagement" },
            { value: "awareness", labelKey: "goal.awareness" },
            { value: "traffic", labelKey: "goal.traffic" },
            { value: "conversions", labelKey: "goal.conversions" },
          ] },
        ],
      },
      {
        id: "target-audience",
        titleKey: "questionnaire.socialMedia.targetAudience",
        fields: [
          { id: "idealFollowers", type: "textarea", labelKey: "form.idealFollowers", placeholderKey: "form.idealFollowers.placeholder", required: true },
          { id: "demographics", type: "textarea", labelKey: "form.demographics", placeholderKey: "form.demographics.placeholder", required: false },
        ],
      },
      {
        id: "content-preferences",
        titleKey: "questionnaire.socialMedia.contentPreferences",
        fields: [
          { id: "contentStyle", type: "multiselect", labelKey: "form.contentStyle", required: false, options: [
            { value: "educational", labelKey: "contentStyle.educational" },
            { value: "entertaining", labelKey: "contentStyle.entertaining" },
            { value: "inspirational", labelKey: "contentStyle.inspirational" },
            { value: "promotional", labelKey: "contentStyle.promotional" },
          ] },
          { id: "postingFrequency", type: "text", labelKey: "form.postingFrequency", placeholderKey: "form.postingFrequency.placeholder", required: false },
          { id: "contentTypes", type: "multiselect", labelKey: "form.contentTypes", required: false, options: [
            { value: "reels", labelKey: "contentType.reels" },
            { value: "carousels", labelKey: "contentType.carousels" },
            { value: "stories", labelKey: "contentType.stories" },
            { value: "longPosts", labelKey: "contentType.longPosts" },
            { value: "live", labelKey: "contentType.live" },
          ] },
        ],
      },
      {
        id: "competitors",
        titleKey: "questionnaire.socialMedia.competitors",
        fields: [
          { id: "competitorExamples", type: "textarea", labelKey: "form.competitorExamples", placeholderKey: "form.competitorExamples.placeholder", required: false },
        ],
      },
      {
        id: "deliverables",
        titleKey: "questionnaire.sections.deliverablesTimeline",
        fields: [
          { id: "smDeliverables", type: "checkbox", labelKey: "form.smDeliverables", required: true, options: [
            { value: "contentCalendar", labelKey: "smDeliverable.contentCalendar" },
            { value: "contentCreation", labelKey: "smDeliverable.contentCreation" },
            { value: "postingScheduling", labelKey: "smDeliverable.postingScheduling" },
            { value: "communityManagement", labelKey: "smDeliverable.communityManagement" },
            { value: "analyticsReports", labelKey: "smDeliverable.analyticsReports" },
          ] },
        ],
      },
      {
        id: "timeline-budget",
        titleKey: "questionnaire.sections.timelineBudget",
        fields: [
          { id: "startDate", type: "text", labelKey: "form.startDate", placeholderKey: "form.startDate.placeholder", required: false },
          { id: "budget", type: "select", labelKey: "form.budget", required: true, options: [
            { value: "0-2500", labelKey: "budget.0-2500" },
            { value: "2500-5000", labelKey: "budget.2500-5000" },
            { value: "5000-10000", labelKey: "budget.5000-10000" },
            { value: "10000+", labelKey: "budget.10000+" },
          ] },
        ],
      },
    ],
  },
  "video-photo": {
    id: "video-photo",
    titleKey: "questionnaire.videoPhoto.title",
    descriptionKey: "questionnaire.videoPhoto.description",
    sections: [
      {
        id: "client-info",
        titleKey: "questionnaire.sections.clientInfo",
        fields: [
          { id: "companyName", type: "text", labelKey: "form.companyName", placeholderKey: "form.companyName.placeholder", required: true },
          { id: "contactPerson", type: "text", labelKey: "form.contactPerson", placeholderKey: "form.contactPerson.placeholder", required: true },
          { id: "email", type: "email", labelKey: "form.email", placeholderKey: "form.email.placeholder", required: true },
          { id: "phone", type: "tel", labelKey: "form.phone", placeholderKey: "form.phone.placeholder", required: false },
        ],
      },
      {
        id: "project-overview",
        titleKey: "questionnaire.sections.projectOverview",
        fields: [
          { id: "contentTypeToEdit", type: "textarea", labelKey: "form.contentTypeToEdit", placeholderKey: "form.contentTypeToEdit.placeholder", required: true },
          { id: "projectPurpose", type: "textarea", labelKey: "form.projectPurpose", placeholderKey: "form.projectPurpose.placeholder", required: true },
        ],
      },
      {
        id: "source-material",
        titleKey: "questionnaire.videoPhoto.sourceMaterial",
        fields: [
          { id: "rawFilesProvision", type: "text", labelKey: "form.rawFilesProvision", placeholderKey: "form.rawFilesProvision.placeholder", required: true },
          { id: "fileFormatResolution", type: "text", labelKey: "form.fileFormatResolution", placeholderKey: "form.fileFormatResolution.placeholder", required: false },
        ],
      },
      {
        id: "editing-style-preferences",
        titleKey: "questionnaire.videoPhoto.editingPreferences",
        fields: [
          { id: "videoStyle", type: "multiselect", labelKey: "form.videoStyle", required: false, options: [
            { value: "cinematic", labelKey: "videoStyle.cinematic" },
            { value: "documentary", labelKey: "videoStyle.documentary" },
            { value: "vlog", labelKey: "videoStyle.vlog" },
            { value: "corporate", labelKey: "videoStyle.corporate" },
            { value: "fastCut", labelKey: "videoStyle.fastCut" },
          ] },
          { id: "photoStyle", type: "multiselect", labelKey: "form.photoStyle", required: false, options: [
            { value: "colorCorrection", labelKey: "photoStyle.colorCorrection" },
            { value: "retouching", labelKey: "photoStyle.retouching" },
            { value: "creativeEffects", labelKey: "photoStyle.creativeEffects" },
          ] },
          { id: "references", type: "textarea", labelKey: "form.references", placeholderKey: "form.references.placeholder", required: false },
        ],
      },
      {
        id: "deliverables",
        titleKey: "questionnaire.sections.deliverablesTimeline",
        fields: [
          { id: "vpDeliverables", type: "checkbox", labelKey: "form.vpDeliverables", required: true, options: [
            { value: "finalVideos", labelKey: "vpDeliverable.finalVideos" },
            { value: "editedPhotos", labelKey: "vpDeliverable.editedPhotos" },
            { value: "graphics", labelKey: "vpDeliverable.graphics" },
            { value: "subtitles", labelKey: "vpDeliverable.subtitles" },
          ] },
        ],
      },
      {
        id: "timeline-budget",
        titleKey: "questionnaire.sections.timelineBudget",
        fields: [
          { id: "deliveryDeadline", type: "text", labelKey: "form.deliveryDeadline", placeholderKey: "form.deliveryDeadline.placeholder", required: false },
          { id: "budget", type: "select", labelKey: "form.budget", required: true, options: [
            { value: "0-2500", labelKey: "budget.0-2500" },
            { value: "2500-5000", labelKey: "budget.2500-5000" },
            { value: "5000-10000", labelKey: "budget.5000-10000" },
            { value: "10000+", labelKey: "budget.10000+" },
          ] },
        ],
      },
    ],
  },
  "music-podcast": {
    id: "music-podcast",
    titleKey: "questionnaire.musicPodcast.title",
    descriptionKey: "questionnaire.musicPodcast.description",
    sections: [
      {
        id: "client-info",
        titleKey: "questionnaire.sections.clientInfo",
        fields: [
          { id: "artistProducerHostName", type: "text", labelKey: "form.artistProducerHostName", placeholderKey: "form.artistProducerHostName.placeholder", required: true },
          { id: "contactPerson", type: "text", labelKey: "form.contactPerson", placeholderKey: "form.contactPerson.placeholder", required: true },
          { id: "email", type: "email", labelKey: "form.email", placeholderKey: "form.email.placeholder", required: true },
          { id: "phone", type: "tel", labelKey: "form.phone", placeholderKey: "form.phone.placeholder", required: false },
        ],
      },
      {
        id: "project-overview",
        titleKey: "questionnaire.sections.projectOverview",
        fields: [
          { id: "mpProjectType", type: "text", labelKey: "form.mpProjectType", placeholderKey: "form.mpProjectType.placeholder", required: true },
          { id: "genreStyle", type: "text", labelKey: "form.genreStyle", placeholderKey: "form.genreStyle.placeholder", required: false },
          { id: "purpose", type: "text", labelKey: "form.purpose", placeholderKey: "form.purpose.placeholder", required: false },
        ],
      },
      {
        id: "source-material",
        titleKey: "questionnaire.musicPodcast.sourceMaterial",
        fields: [
          { id: "stemsProvision", type: "text", labelKey: "form.stemsProvision", placeholderKey: "form.stemsProvision.placeholder", required: true },
          { id: "fileFormatsSampleRate", type: "text", labelKey: "form.fileFormatsSampleRate", placeholderKey: "form.fileFormatsSampleRate.placeholder", required: false },
        ],
      },
      {
        id: "mixing-editing-needs",
        titleKey: "questionnaire.musicPodcast.mixingEditing",
        fields: [
          { id: "cleanup", type: "checkbox", labelKey: "form.cleanup", required: false, options: [
            { value: "noiseReduction", labelKey: "cleanup.noiseReduction" },
            { value: "popsClicks", labelKey: "cleanup.popsClicks" },
          ] },
          { id: "vocalTuning", type: "checkbox", labelKey: "form.vocalTuning", required: false, options: [
            { value: "pitchCorrection", labelKey: "vocalTuning.pitchCorrection" },
            { value: "alignment", labelKey: "vocalTuning.alignment" },
          ] },
          { id: "mixing", type: "checkbox", labelKey: "form.mixing", required: false, options: [
            { value: "balancing", labelKey: "mixing.balancing" },
            { value: "panning", labelKey: "mixing.panning" },
            { value: "effects", labelKey: "mixing.effects" },
          ] },
          { id: "mastering", type: "checkbox", labelKey: "form.mastering", required: false, options: [
            { value: "loudness", labelKey: "mastering.loudness" },
            { value: "eq", labelKey: "mastering.eq" },
            { value: "stereoWidth", labelKey: "mastering.stereoWidth" },
          ] },
        ],
      },
      {
        id: "creative-preferences",
        titleKey: "questionnaire.musicPodcast.creativePreferences",
        fields: [
          { id: "referenceTracks", type: "textarea", labelKey: "form.referenceTracks", placeholderKey: "form.referenceTracks.placeholder", required: false },
          { id: "desiredVibe", type: "multiselect", labelKey: "form.desiredVibe", required: false, options: [
            { value: "warm", labelKey: "vibe.warm" },
            { value: "bright", labelKey: "vibe.bright" },
            { value: "punchy", labelKey: "vibe.punchy" },
            { value: "natural", labelKey: "vibe.natural" },
          ] },
        ],
      },
      {
        id: "deliverables",
        titleKey: "questionnaire.sections.deliverablesTimeline",
        fields: [
          { id: "mpDeliverables", type: "checkbox", labelKey: "form.mpDeliverables", required: true, options: [
            { value: "mixedMasteredStereo", labelKey: "mpDeliverable.mixedMasteredStereo" },
            { value: "projectFiles", labelKey: "mpDeliverable.projectFiles" },
            { value: "podcastExports", labelKey: "mpDeliverable.podcastExports" },
            { value: "shortFormClips", labelKey: "mpDeliverable.shortFormClips" },
          ] },
        ],
      },
      {
        id: "timeline-budget",
        titleKey: "questionnaire.sections.timelineBudget",
        fields: [
          { id: "deliveryDeadline", type: "text", labelKey: "form.deliveryDeadline", placeholderKey: "form.deliveryDeadline.placeholder", required: false },
          { id: "budget", type: "select", labelKey: "form.budget", required: true, options: [
            { value: "0-2500", labelKey: "budget.0-2500" },
            { value: "2500-5000", labelKey: "budget.2500-5000" },
            { value: "5000-10000", labelKey: "budget.5000-10000" },
            { value: "10000+", labelKey: "budget.10000+" },
          ] },
        ],
      },
    ],
  },
  "web-development": {
    id: "web-development",
    titleKey: "questionnaire.webDev.title",
    descriptionKey: "questionnaire.webDev.description",
    sections: [
      {
        id: "client-info",
        titleKey: "questionnaire.sections.clientInfo",
        fields: [
          {
            id: "companyName",
            type: "text",
            labelKey: "form.companyName",
            placeholderKey: "form.companyName.placeholder",
            required: true,
          },
          {
            id: "contactPerson",
            type: "text",
            labelKey: "form.contactPerson",
            placeholderKey: "form.contactPerson.placeholder",
            required: true,
          },
          {
            id: "email",
            type: "email",
            labelKey: "form.email",
            placeholderKey: "form.email.placeholder",
            required: true,
          },
          {
            id: "phone",
            type: "tel",
            labelKey: "form.phone",
            placeholderKey: "form.phone.placeholder",
            required: false,
          },
        ],
      },
      {
        id: "project-overview",
        titleKey: "questionnaire.sections.projectOverview",
        fields: [
          {
            id: "projectType",
            type: "radio",
            labelKey: "form.projectType",
            required: true,
            options: [
              { value: "website", labelKey: "projectType.website" },
              { value: "mobileApp", labelKey: "projectType.mobileApp" },
              { value: "webApp", labelKey: "projectType.webApp" },
              { value: "software", labelKey: "projectType.software" },
            ],
          },
          {
            id: "projectPurpose",
            type: "textarea",
            labelKey: "form.projectPurpose",
            placeholderKey: "form.projectPurpose.placeholder",
            required: true,
          },
          {
            id: "targetUsers",
            type: "textarea",
            labelKey: "form.targetUsers",
            placeholderKey: "form.targetUsers.placeholder",
            required: true,
          },
        ],
      },
      {
        id: "features-functionality",
        titleKey: "questionnaire.sections.featuresFunctionality",
        fields: [
          {
            id: "coreFeatures",
            type: "textarea",
            labelKey: "form.coreFeatures",
            placeholderKey: "form.coreFeatures.placeholder",
            required: true,
          },
          {
            id: "integrations",
            type: "multiselect",
            labelKey: "form.integrations",
            required: false,
            options: [
              { value: "payment", labelKey: "integration.payment" },
              { value: "crm", labelKey: "integration.crm" },
              { value: "analytics", labelKey: "integration.analytics" },
              { value: "social", labelKey: "integration.social" },
              { value: "email", labelKey: "integration.email" },
              { value: "api", labelKey: "integration.api" },
            ],
          },
          {
            id: "platforms",
            type: "checkbox",
            labelKey: "form.platforms",
            required: true,
            options: [
              { value: "ios", labelKey: "platform.ios" },
              { value: "android", labelKey: "platform.android" },
              { value: "web", labelKey: "platform.web" },
              { value: "desktop", labelKey: "platform.desktop" },
            ],
          },
        ],
      },
      {
        id: "design-technical",
        titleKey: "questionnaire.sections.designTechnical",
        fields: [
          {
            id: "designStyle",
            type: "multiselect",
            labelKey: "form.designStyle",
            required: true,
            options: [
              { value: "modern", labelKey: "style.modern" },
              { value: "corporate", labelKey: "style.corporate" },
              { value: "minimal", labelKey: "style.minimal" },
              { value: "creative", labelKey: "style.creative" },
            ],
          },
          {
            id: "techStack",
            type: "text",
            labelKey: "form.techStack",
            placeholderKey: "form.techStack.placeholder",
            required: false,
          },
          {
            id: "hosting",
            type: "text",
            labelKey: "form.hosting",
            placeholderKey: "form.hosting.placeholder",
            required: false,
          },
        ],
      },
      {
        id: "timeline-budget",
        titleKey: "questionnaire.sections.timelineBudget",
        fields: [
          {
            id: "launchDate",
            type: "select",
            labelKey: "form.launchDate",
            required: true,
            options: [
              { value: "1month", labelKey: "timeline.1month" },
              { value: "2-3months", labelKey: "timeline.2-3months" },
              { value: "3-6months", labelKey: "timeline.3-6months" },
              { value: "6months+", labelKey: "timeline.6months+" },
            ],
          },
          {
            id: "budget",
            type: "select",
            labelKey: "form.budget",
            required: true,
            options: [
              { value: "0-5000", labelKey: "budget.0-5000" },
              { value: "5000-10000", labelKey: "budget.5000-10000" },
              { value: "10000-25000", labelKey: "budget.10000-25000" },
              { value: "25000+", labelKey: "budget.25000+" },
            ],
          },
        ],
      },
    ],
  },
  // Additional questionnaire configs for other services would follow the same pattern
  "digital-marketing": {
    id: "digital-marketing",
    titleKey: "questionnaire.digitalMarketing.title",
    descriptionKey: "questionnaire.digitalMarketing.description",
    sections: [
      {
        id: "client-info",
        titleKey: "questionnaire.sections.clientInfo",
        fields: [
          {
            id: "companyName",
            type: "text",
            labelKey: "form.companyName",
            placeholderKey: "form.companyName.placeholder",
            required: true,
          },
          {
            id: "contactPerson",
            type: "text",
            labelKey: "form.contactPerson",
            placeholderKey: "form.contactPerson.placeholder",
            required: true,
          },
          {
            id: "email",
            type: "email",
            labelKey: "form.email",
            placeholderKey: "form.email.placeholder",
            required: true,
          },
          {
            id: "phone",
            type: "tel",
            labelKey: "form.phone",
            placeholderKey: "form.phone.placeholder",
            required: false,
          },
        ],
      },
      {
        id: "marketing-objectives",
        titleKey: "questionnaire.sections.marketingObjectives",
        fields: [
          {
            id: "marketingGoals",
            type: "multiselect",
            labelKey: "form.marketingGoals",
            required: true,
            options: [
              { value: "sales", labelKey: "marketingGoal.sales" },
              { value: "awareness", labelKey: "marketingGoal.awareness" },
              { value: "leads", labelKey: "marketingGoal.leads" },
              { value: "traffic", labelKey: "marketingGoal.traffic" },
            ],
          },
          {
            id: "kpis",
            type: "textarea",
            labelKey: "form.kpis",
            placeholderKey: "form.kpis.placeholder",
            required: true,
          },
          {
            id: "targetAudience",
            type: "textarea",
            labelKey: "form.targetAudience",
            placeholderKey: "form.targetAudience.placeholder",
            required: true,
          },
        ],
      },
      {
        id: "current-marketing",
        titleKey: "questionnaire.sections.currentMarketing",
        fields: [
          {
            id: "currentChannels",
            type: "multiselect",
            labelKey: "form.currentChannels",
            required: false,
            options: [
              { value: "seo", labelKey: "channel.seo" },
              { value: "googleAds", labelKey: "channel.googleAds" },
              { value: "facebookAds", labelKey: "channel.facebookAds" },
              { value: "email", labelKey: "channel.email" },
              { value: "content", labelKey: "channel.content" },
            ],
          },
          {
            id: "whatWorks",
            type: "textarea",
            labelKey: "form.whatWorks",
            placeholderKey: "form.whatWorks.placeholder",
            required: false,
          },
          {
            id: "competitors",
            type: "textarea",
            labelKey: "form.competitors",
            placeholderKey: "form.competitors.placeholder",
            required: false,
          },
        ],
      },
      {
        id: "services-budget",
        titleKey: "questionnaire.sections.servicesBudget",
        fields: [
          {
            id: "servicesNeeded",
            type: "checkbox",
            labelKey: "form.servicesNeeded",
            required: true,
            options: [
              { value: "seo", labelKey: "service.seo" },
              { value: "contentMarketing", labelKey: "service.contentMarketing" },
              { value: "emailMarketing", labelKey: "service.emailMarketing" },
              { value: "paidAds", labelKey: "service.paidAds" },
              { value: "analytics", labelKey: "service.analytics" },
            ],
          },
          {
            id: "campaignDuration",
            type: "select",
            labelKey: "form.campaignDuration",
            required: true,
            options: [
              { value: "1-3months", labelKey: "duration.1-3months" },
              { value: "3-6months", labelKey: "duration.3-6months" },
              { value: "6-12months", labelKey: "duration.6-12months" },
              { value: "ongoing", labelKey: "duration.ongoing" },
            ],
          },
          {
            id: "budget",
            type: "select",
            labelKey: "form.budget",
            required: true,
            options: [
              { value: "0-2500", labelKey: "budget.0-2500" },
              { value: "2500-5000", labelKey: "budget.2500-5000" },
              { value: "5000-10000", labelKey: "budget.5000-10000" },
              { value: "10000+", labelKey: "budget.10000+" },
            ],
          },
        ],
      },
    ],
  },
}
