from rest_framework import serializers

from . import models


class MemberSerializer(serializers.ModelSerializer):
    url = serializers.HyperlinkedIdentityField("member-detail")

    class Meta:
        model = models.Member
        fields = "__all__"


class LabelSerializer(serializers.ModelSerializer):
    url = serializers.HyperlinkedIdentityField("member-detail")

    class Meta:
        model = models.Label
        fields = "__all__"


class IssueSerializer(serializers.ModelSerializer):
    url = serializers.HyperlinkedIdentityField("issue-detail")
    # assignees = MemberSerializer(many=True, read_only=True)
    # labels = LabelSerializer(many=True, read_only=True)

    class Meta:
        model = models.Issue
        fields = "__all__"


class ProjectSerializer(serializers.ModelSerializer):
    url = serializers.HyperlinkedIdentityField("project-detail")
    # issues = IssueSerializer(many=True, read_only=True)
    # members = MemberSerializer(many=True, read_only=True)
    # labels = LabelSerializer(many=True, read_only=True)

    class Meta:
        model = models.Project
        fields = "__all__"
