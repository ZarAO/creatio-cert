using System;
using Terrasoft.Common;
using Terrasoft.Core;
using Terrasoft.Core.Entities;

namespace GymApp
{

    public class UsrWorkoutSessionPriceRepository
    {
        private static readonly Guid DailyFrequencyId = new Guid("88f4e729-144a-4fae-bdce-ea9ea9bb6cca");
        private static readonly Guid ThreeTimesAWeekFrequencyId = new Guid("9aeb3acf-5729-4fa1-8eb1-65a310ab0296");
        private static readonly Guid WeeklyFrequencyId = new Guid("eb4bd65d-fd8d-4296-8386-2705386ec2e5");
        private static readonly Guid PlannedStatusId = new Guid("3cf6b89b-648a-44ee-846b-3d71df81ae53");

        private readonly UserConnection _userConnection;

        public UsrWorkoutSessionPriceRepository(UserConnection userConnection)
        {
            _userConnection = userConnection;
        }

        public decimal GetPlannedSessionsTotalPriceByWorkoutProgramCode(string workoutProgramCode)
        {
            if (workoutProgramCode.IsNullOrEmpty())
            {
                return -1;
            }

            var workoutProgramId = GetWorkoutProgramIdByCode(workoutProgramCode);

            return workoutProgramId.IsEmpty()
                ? -1
                : GetPlannedSessionsTotalPriceByProgramId(workoutProgramId);
        }

        public int AddAutomaticWorkoutSessions(Guid workoutProgramId)
        {
            if (workoutProgramId.IsEmpty())
            {
                return 0;
            }

            var frequencyId = GetWorkoutProgramFrequencyId(workoutProgramId);
            int dayIncrement = GetDayIncrementByFrequencyId(frequencyId);

            EntitySchema sessionSchema = _userConnection.EntitySchemaManager.GetInstanceByName("UsrWorkoutSession");

            DateTime firstSessionDate = DateTime.UtcNow.Date;
            int createdCount = 0;

            for (int i = 0; i < 6; i++)
            {
                Entity session = sessionSchema.CreateEntity(_userConnection);
                session.SetDefColumnValues();
                session.SetColumnValue("UsrWorkoutProgramId", workoutProgramId);
                session.SetColumnValue("UsrWorkoutDate", firstSessionDate.AddDays(i * dayIncrement));
                session.Save(false);
                createdCount++;
            }

            return createdCount;
        }

        private Guid GetWorkoutProgramIdByCode(string workoutProgramCode)
        {
            var esq = new EntitySchemaQuery(_userConnection.EntitySchemaManager, "UsrWorkoutProgram")
            {
                RowCount = 1
            };

            var idColumn = esq.AddColumn("Id");
            esq.Filters.Add(esq.CreateFilterWithParameters(FilterComparisonType.Equal, "UsrCode", workoutProgramCode));

            EntityCollection programs = esq.GetEntityCollection(_userConnection);

            return programs.IsNullOrEmpty()
                ? Guid.Empty
                : programs[0].GetTypedColumnValue<Guid>(idColumn.Name);
        }

        private Guid GetWorkoutProgramFrequencyId(Guid workoutProgramId)
        {
            var esq = new EntitySchemaQuery(_userConnection.EntitySchemaManager, "UsrWorkoutProgram")
            {
                RowCount = 1
            };

            var frequencyColumn = esq.AddColumn("UsrWorkoutFrequency");
            esq.Filters.Add(esq.CreateFilterWithParameters(FilterComparisonType.Equal, "Id", workoutProgramId));

            EntityCollection programs = esq.GetEntityCollection(_userConnection);

            return programs.IsNullOrEmpty()
                ? Guid.Empty
                : programs[0].GetTypedColumnValue<Guid>(frequencyColumn.Name);
        }

        private int GetDayIncrementByFrequencyId(Guid frequencyId)
        {
            if (frequencyId == WeeklyFrequencyId) return 7;
            if (frequencyId == ThreeTimesAWeekFrequencyId) return 2;
            return 1;
        }

        private decimal GetPlannedSessionsTotalPriceByProgramId(Guid workoutProgramId)
        {
            var esq = new EntitySchemaQuery(_userConnection.EntitySchemaManager, "UsrWorkoutSession");
            var priceColumn = esq.AddColumn("UsrPrice");

            esq.Filters.Add(esq.CreateFilterWithParameters(
                FilterComparisonType.Equal,
                "UsrWorkoutProgram",
                workoutProgramId
            ));

            esq.Filters.Add(esq.CreateFilterWithParameters(
                FilterComparisonType.Equal,
                "UsrSessionStatus",
                PlannedStatusId
            ));

            var sessions = esq.GetEntityCollection(_userConnection);

            decimal totalPrice = 0;
            foreach (var session in sessions)
            {
                totalPrice += session.GetTypedColumnValue<decimal>(priceColumn.Name);
            }

            return totalPrice;
        }
    }
}
