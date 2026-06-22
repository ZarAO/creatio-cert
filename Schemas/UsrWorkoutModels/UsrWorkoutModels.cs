using System.Runtime.Serialization;

namespace GymApp
{


    [DataContract]
    public class UsrWorkoutSessionPriceResponse
    {
        [DataMember(Name = "totalPrice")]
        public decimal TotalPrice { get; set; }
    }
}