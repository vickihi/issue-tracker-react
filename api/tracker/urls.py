from rest_framework.routers import DefaultRouter

from projects import views

router = DefaultRouter()
router.register("projects", views.ProjectViewSet)
router.register("issues", views.IssueViewSet, basename="issue")
router.register("members", views.MemberViewSet)
router.register("labels", views.LabelViewSet)

urlpatterns = router.urls
