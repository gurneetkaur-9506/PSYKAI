import { notFound } from "next/navigation";
import {
  AssistantComparisonScreen,
  AssistantConversationScreen,
  AssistantWelcomeScreen,
  ContextualAssistantScreen,
} from "@/components/screens/AssistantScreens";
import { AuthScreen } from "@/components/screens/AuthScreens";
import {
  CollectionsScreen,
  CuratedCollectionDetailScreen,
  PersonalCollectionDetailScreen,
} from "@/components/screens/CollectionScreens";
import { ExploreScreen } from "@/components/screens/ExploreScreen";
import {
  FormatSelectionScreen,
  InterestSelectionScreen,
} from "@/components/screens/OnboardingScreens";
import {
  LibraryScreen,
  PersonalizedHomeScreen,
  ProfileScreen,
} from "@/components/screens/PersonalScreens";
import { ResourceDetailScreen } from "@/components/screens/ResourceDetailScreen";
import {
  AccountSettingsScreen,
  PrivacySecurityScreen,
  RecommendationSettingsScreen,
} from "@/components/screens/SettingsScreens";
import {
  TopicArchiveScreen,
  TopicDetailScreen,
} from "@/components/screens/TopicScreens";
import { collections } from "@/data/collections";
import { resources } from "@/data/resources";
import { topics } from "@/data/topics";

interface DestinationPageProps {
  params: {
    destination: string[];
  };
  searchParams?: Record<string, string | string[] | undefined>;
}

function firstValue(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

function findResource(value: string | undefined) {
  return value
    ? resources.find((resource) => resource.id === value || resource.slug === value)
    : undefined;
}

export default function DestinationPage({
  params,
  searchParams = {},
}: DestinationPageProps) {
  const segments = params.destination;
  const route = segments.join("/");

  if (route === "explore") {
    return (
      <ExploreScreen
        initialFormat={firstValue(searchParams.format)}
        initialQuery={firstValue(searchParams.q)}
        initialTopic={firstValue(searchParams.topic)}
      />
    );
  }
  if (route === "topics") return <TopicArchiveScreen />;
  if (segments.length === 2 && segments[0] === "topics") {
    const topic = topics.find((item) => item.slug === segments[1]);
    return topic ? <TopicDetailScreen topic={topic} /> : notFound();
  }
  if (segments.length === 2 && segments[0] === "resources") {
    const resource = resources.find((item) => item.slug === segments[1]);
    return resource ? <ResourceDetailScreen resource={resource} /> : notFound();
  }
  if (route === "collections") return <CollectionsScreen />;
  if (segments.length === 2 && segments[0] === "collections") {
    const collection = collections.find((item) => item.slug === segments[1]);
    return collection ? (
      <CuratedCollectionDetailScreen slug={collection.slug} />
    ) : (
      notFound()
    );
  }
  if (route === "library") return <LibraryScreen />;
  if (segments.length === 3 && segments[0] === "library" && segments[1] === "collections") {
    return <PersonalCollectionDetailScreen id={segments[2]} />;
  }
  if (route === "login" || route === "signin" || route === "auth/signin") {
    return <AuthScreen kind="login" />;
  }
  if (route === "signup" || route === "auth/signup") {
    return <AuthScreen kind="signup" />;
  }
  if (route === "forgot-password") return <AuthScreen kind="forgot" />;
  if (route === "reset-password") return <AuthScreen kind="reset" />;
  if (route === "verify-email") return <AuthScreen kind="verify" />;
  if (route === "onboarding/interests") return <InterestSelectionScreen />;
  if (route === "onboarding/formats") return <FormatSelectionScreen />;
  if (route === "home") return <PersonalizedHomeScreen />;
  if (route === "profile") return <ProfileScreen />;
  if (route === "settings" || route === "settings/account") {
    return <AccountSettingsScreen />;
  }
  if (route === "settings/privacy") return <PrivacySecurityScreen />;
  if (route === "settings/recommendations") {
    return <RecommendationSettingsScreen />;
  }
  if (route === "assistant") {
    return <AssistantWelcomeScreen initialQuery={firstValue(searchParams.q)} />;
  }
  if (route === "assistant/conversation") return <AssistantConversationScreen />;
  if (route === "assistant/compare") {
    const left = findResource(firstValue(searchParams.left));
    const right = findResource(firstValue(searchParams.right));
    return (
      <AssistantComparisonScreen
        leftId={left?.id}
        rightId={right?.id}
      />
    );
  }
  if (route === "assistant/context" || route === "assistant/panel") {
    const resource =
      findResource(firstValue(searchParams.resource)) ??
      resources.find((item) => item.slug === "gone-girl");
    return resource ? (
      <ContextualAssistantScreen resource={resource} />
    ) : (
      notFound()
    );
  }

  notFound();
}
