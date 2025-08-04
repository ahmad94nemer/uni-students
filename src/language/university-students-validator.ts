import type { ValidationAcceptor, ValidationChecks } from 'langium';
import type { UniversityStudentsAstType, StudyStatement } from './generated/ast.js';
import type { UniversityStudentsServices } from './university-students-module.js';

/**
 * Register custom validation checks.
 */
export function registerValidationChecks(services: UniversityStudentsServices) {
    const registry = services.validation.ValidationRegistry;
    const validator = new UniversityStudentsValidator();
    const checks: ValidationChecks<UniversityStudentsAstType> = {
        StudyStatement: validator.checkStudyStatement
    };
    registry.register(checks, validator);
}

/**
 * Implementation of custom validations.
 */
export class UniversityStudentsValidator {

    checkStudyStatement(statement: StudyStatement, accept: ValidationAcceptor): void {
        const student = statement.student.ref;
        const university = statement.university.ref;
        const discipline = statement.discipline.ref;

        // 1. Age validation: Student must be at least 18 years old
        if (student?.age !== undefined && student.age < 18) {
            accept('error', `Student ${student.name} (age: ${student.age}) is too young to study. Minimum age is 18.`, {node: statement, property: 'student'});
        }

        // 2. Validation: University offers the referenced discipline
        if (university && discipline) {
            const offered = university.disciplines.some(d => d.ref?.name === discipline.name);
            if (!offered) {
                accept('error', `Discipline '${discipline.name}' is not offered by university '${university.name}'.`, {node: statement, property: 'discipline'});
            }
        }
    }
}