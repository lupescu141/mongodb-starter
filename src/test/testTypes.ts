import {Animal} from '../types/Animal';
import {Category} from '../types/Category';
import {Species} from '../types/Species';

type TestAnimal = Animal & {
  _id: string;
};

type TestSpecies = Species & {
  _id: string;
};

type PostSpecies = Omit<Species, 'category'> & {
  category: string;
};

type TestCategory = Category & {
  _id: string;
};

export {TestAnimal, TestSpecies, PostSpecies, TestCategory};
