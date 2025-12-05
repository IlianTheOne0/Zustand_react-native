import { create } from 'zustand';

import { DefaultState, defaultStore } from './default.store';

const useCart = create<DefaultState>(defaultStore);

export default useCart;