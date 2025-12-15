import people_data from "../data/people_data.json";

export class PeopleProcessing {
  getById(id: number) {
    return people_data.find((p) => p.id === id);
  }

  getAll(searchTerm?: string) {
    if (!searchTerm) return people_data;

    const terms = searchTerm.toLowerCase().trim().split(/\s+/);

    return people_data.filter((person) => {
      const searchable =
        `${person.first_name} ${person.last_name}`.toLowerCase();

      return terms.every((term) => searchable.includes(term));
    });
  }
}
