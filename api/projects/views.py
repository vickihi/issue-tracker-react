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
        issues = models.Issue.objects.all()

        project = self.request.query_params.get("project")
        search = self.request.query_params.get("search")
        assignees = self.request.query_params.getlist("assignees")
        labels = self.request.query_params.getlist("labels")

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
    """
    Members can be filtered by project and issue.
    E.g.: /members/?issue=1
    """

    serializer_class = serializers.MemberSerializer

    def get_queryset(self):
        members = models.Member.objects.all()

        project = self.request.query_params.get("project")
        issue = self.request.query_params.get("issue")

        if project:
            members = members.filter(project=project)
        if issue:
            members = members.filter(issue=issue)

        return members


class LabelViewSet(viewsets.ModelViewSet):
    """
    Labels can be filtered by project and issue.
    E.g.: /labels/?issue=1
    """

    serializer_class = serializers.LabelSerializer

    def get_queryset(self):
        labels = models.Label.objects.all()

        project = self.request.query_params.get("project")
        issue = self.request.query_params.get("issue")

        if project:
            labels = labels.filter(project=project)
        if issue:
            labels = labels.filter(issue=issue)

        return labels
