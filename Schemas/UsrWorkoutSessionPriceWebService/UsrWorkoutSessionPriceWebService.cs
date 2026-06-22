using System.ServiceModel;
using System.ServiceModel.Activation;
using System.ServiceModel.Web;
using Terrasoft.Web.Common;

namespace GymApp
{

    [ServiceContract]
    [AspNetCompatibilityRequirements(RequirementsMode = AspNetCompatibilityRequirementsMode.Required)]
    public class UsrWorkoutSessionPriceWebService : BaseService
    {
        [OperationContract]
        [WebInvoke(
            Method = "POST",
            RequestFormat = WebMessageFormat.Json,
            ResponseFormat = WebMessageFormat.Json,
            BodyStyle = WebMessageBodyStyle.WrappedRequest)]
        public UsrWorkoutSessionPriceResponse GetPlannedSessionsTotalPrice(string workoutProgramCode)
        {
            var repository = new UsrWorkoutSessionPriceRepository(UserConnection);

            var totalPrice = repository.GetPlannedSessionsTotalPriceByWorkoutProgramCode(workoutProgramCode);

            return new UsrWorkoutSessionPriceResponse
            {
                TotalPrice = totalPrice
            };
        }
    }
}