import { defineStore } from "pinia";
import { ref } from "vue";

export const useReservations = defineStore('reservation', () => {

    const reservations = ref([])

    function getReservations(){
        return reservations.value
    }

    function makeReservation(reservation){
        reservations.value.push(reservation)
    }

    function deleteReservation(id){
        if(confirm("Are you sure?")){
            reservations.value.splice(id, 1)
            alert("Deleted")
        }else{
            alert("Delete cancelled")
        }
        
    }

    function getReservation(id){
        if (reservations.value.findIndex((a) => a.getReservationId() == id) != -1){
            return reservations.value[reservations.value.findIndex((a) => a.getReservationId() == id)]
        }
    }

    return{getReservations, makeReservation, deleteReservation, getReservation}
})