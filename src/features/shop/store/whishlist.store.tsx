import { create } from 'zustand';

import { DefaultState, defaultStore } from './default.store';

const useWhishlist = create<DefaultState>(defaultStore);

export default useWhishlist;