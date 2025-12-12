/**
 * Configuration Validation Utility
 *
 * Validates the CV configuration and provides helpful error messages
 */

import type { CVConfig } from "@/lib/types/cv-config";

export interface ValidationError {
  field: string;
  message: string;
  severity: "error" | "warning";
}

export interface ValidationResult {
  isValid: boolean;
  errors: ValidationError[];
  warnings: ValidationError[];
}

/**
 * Validate the CV configuration
 * @param config - The CV configuration to validate
 * @returns Validation result with errors and warnings
 */
export function validateConfig(config: CVConfig): ValidationResult {
  const errors: ValidationError[] = [];
  const warnings: ValidationError[] = [];

  // Validate personal information
  if (!config.personal.name || config.personal.name.trim() === "") {
    errors.push({
      field: "personal.name",
      message: "Name is required",
      severity: "error",
    });
  }

  if (!config.personal.title || config.personal.title.trim() === "") {
    errors.push({
      field: "personal.title",
      message: "Title is required",
      severity: "error",
    });
  }

  if (!config.personal.bio || config.personal.bio.trim() === "") {
    warnings.push({
      field: "personal.bio",
      message: "Bio is recommended for better SEO",
      severity: "warning",
    });
  }

  if (!config.personal.avatar.url || config.personal.avatar.url.trim() === "") {
    warnings.push({
      field: "personal.avatar.url",
      message: "Avatar image is recommended",
      severity: "warning",
    });
  }

  // Validate social links
  const hasAnySocialLink = Object.values(config.social).some(
    (link) => link && link.show,
  );
  if (!hasAnySocialLink) {
    warnings.push({
      field: "social",
      message: "At least one social link is recommended",
      severity: "warning",
    });
  }

  // Validate navigation
  if (!config.navigation || config.navigation.length === 0) {
    errors.push({
      field: "navigation",
      message: "At least one navigation item is required",
      severity: "error",
    });
  }

  // Validate skills
  if (!config.skills || config.skills.length === 0) {
    warnings.push({
      field: "skills",
      message: "Skills section is empty",
      severity: "warning",
    });
  }

  // Validate experiences
  if (!config.experiences || config.experiences.length === 0) {
    warnings.push({
      field: "experiences",
      message: "Experience section is empty",
      severity: "warning",
    });
  }

  // Validate projects
  if (!config.projects || config.projects.length === 0) {
    warnings.push({
      field: "projects",
      message: "Projects section is empty",
      severity: "warning",
    });
  }

  // Validate SEO
  if (!config.seo.title || config.seo.title.trim() === "") {
    errors.push({
      field: "seo.title",
      message: "SEO title is required",
      severity: "error",
    });
  }

  if (config.seo.title && config.seo.title.length > 60) {
    warnings.push({
      field: "seo.title",
      message: "SEO title should be under 60 characters for best results",
      severity: "warning",
    });
  }

  if (!config.seo.description || config.seo.description.trim() === "") {
    errors.push({
      field: "seo.description",
      message: "SEO description is required",
      severity: "error",
    });
  }

  if (config.seo.description && config.seo.description.length > 160) {
    warnings.push({
      field: "seo.description",
      message:
        "SEO description should be under 160 characters for best results",
      severity: "warning",
    });
  }

  // Validate theme
  if (!config.theme.primaryColor || config.theme.primaryColor.trim() === "") {
    warnings.push({
      field: "theme.primaryColor",
      message: "Primary color is recommended",
      severity: "warning",
    });
  }

  return {
    isValid: errors.length === 0,
    errors,
    warnings,
  };
}

/**
 * Print validation results to console
 * @param result - Validation result
 */
export function printValidationResult(result: ValidationResult): void {
  if (result.isValid && result.warnings.length === 0) {
    console.log("✅ Configuration is valid!");
    return;
  }

  if (result.errors.length > 0) {
    console.error("❌ Configuration has errors:");
    result.errors.forEach((error) => {
      console.error(`  - ${error.field}: ${error.message}`);
    });
  }

  if (result.warnings.length > 0) {
    console.warn("⚠️  Configuration has warnings:");
    result.warnings.forEach((warning) => {
      console.warn(`  - ${warning.field}: ${warning.message}`);
    });
  }
}
