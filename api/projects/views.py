from rest_framework import viewsets

from . import models, serializers


class ProjectViewSet(viewsets.ModelViewSet):
    queryset = models.Project.objects.all()
    serializer_class = serializers.ProjectSerializer


class IssueViewSet(viewsets.ModelViewSet):
    """
    Issues can be searched by name, and filtered by project, assignees
    and labels.
    E.g.: /issues/?search=login&assignees=1&assignees=2&labels=1&project=1
    """

    serializer_class = serializers.IssueSerializer

    def get_queryset(self):
        project = self.request.query_params.get("project")
        search = self.request.query_params.get("search")
        assignees = self.request.query_params.getlist("assignees")
        labels = self.request.query_params.getlist("labels")

        issues = models.Issue.objects.all()

        if project:
            issues = issues.filter(project=project)
        if search:
            issues = issues.filter(title__icontains=search)

        # All assignees/labels in the URL must be assigned to the issue.
        for assignee in assignees:
            issues = issues.filter(assignees=assignee)
        for label in labels:
            issues = issues.filter(labels=label)
        return issues


class MemberViewSet(viewsets.ModelViewSet):
    queryset = models.Member.objects.all()
    serializer_class = serializers.MemberSerializer


class LabelViewSet(viewsets.ModelViewSet):
    queryset = models.Label.objects.all()
    serializer_class = serializers.LabelSerializer
