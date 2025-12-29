import Vue from 'vue'

export default {
  mutations: {
    addEvent({ curComponent }, { event, param }) {
      console.log(curComponent,'curComponent1');
      
      curComponent.events[event] = param

      console.log(curComponent,'curComponent2');
      
    },

    removeEvent({ curComponent }, event) {
      Vue.delete(curComponent.events, event)
    },
  },
}
