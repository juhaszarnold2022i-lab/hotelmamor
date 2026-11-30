import { defineStore } from "pinia";
import { ref } from "vue";

export const useRooms = defineStore('rooms', () => {
    const rooms = ref([])

    function getRooms(){
        return rooms.value
    }

    function addRooms(room){
        rooms.value.push(room)
    }


    return{getRooms, addRooms}

})