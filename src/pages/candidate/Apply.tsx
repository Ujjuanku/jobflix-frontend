import { useParams, useNavigate } from "react-router-dom";
import ApplyForm from "../../components/candidate/ApplyForm";

export default function ApplyPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  if (!id) {
    return <div>Invalid job</div>;
  }

  const jobId = Number(id);

  const handleSubmit = (data: {
    applicantName: string;
    applicantEmail: string;
    coverLetter?: string;
    resume?: any;
  }) => {
    // 🔥 attach jobId here
    const payload = {
      ...data,
      jobId,
    };

    console.log("Submitting application:", payload);

    // TODO: call Application API here

    navigate("/candidate/success");
  };

  return (
    <ApplyForm
      defaultValues={{
        applicantName: "",
        applicantEmail: "",
        coverLetter: "",
      }}
      onSubmit={handleSubmit}
    />
  );
}
