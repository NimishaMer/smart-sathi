export const subjectIdsByStandard = {
  11: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], // Standard 11 - Arts
  12: [41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53], // Standard 12 - Arts
};

export const filterSubjectsByStandard = (subjects, standardIndex) => {
  const allowedIds = subjectIdsByStandard[standardIndex];
  if (!allowedIds) return [];

  return subjects.filter((item) =>
    allowedIds.includes(Number(item.kram))
  );
};
