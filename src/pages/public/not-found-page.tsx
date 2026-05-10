import { SearchX } from "lucide-react";
import { Link } from "react-router-dom";
import { EmptyState } from "@/components/common/empty-state";
import { Button } from "@/components/ui/button";

function NotFoundPage() {
  return (
    <section className="container py-20">
      <EmptyState
        icon={SearchX}
        title="Page not found"
        description="The route you opened does not exist in this LMS frontend."
        action={
          <Button asChild>
            <Link to="/">Return home</Link>
          </Button>
        }
      />
    </section>
  );
}

export default NotFoundPage;
