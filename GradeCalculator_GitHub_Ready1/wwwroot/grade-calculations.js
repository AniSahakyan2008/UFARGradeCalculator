    export function format(value) {
      return Number.isFinite(value) ? value.toFixed(2) : "—";
    }

    export function average(subjects, grades) {
      const evaluated = subjects.filter(subject => grades[subject.id] !== undefined);
      if (!evaluated.length) return null;
      const credits = evaluated.reduce((sum, subject) => sum + subject.ects, 0);
      return evaluated.reduce((sum, subject) => sum + grades[subject.id] * subject.ects, 0) / credits;
    }

    export function statusFor(subject, grades) {
      const grade = grades[subject.id];
      return grade === undefined ? "pending" : grade >= 10 ? "pass" : "fail";
    }