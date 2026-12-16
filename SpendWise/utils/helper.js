// Helper functions common reusable functions

export const Helpers = {
  formatDate(date) {
    const parts = date.split("-");

    const year = Number(parts[0]);
    const month = Number(parts[1]);
    const day = Number(parts[2]);

    return new Date(year, month - 1, day).toLocaleDateString("en-IN");
  },
};
